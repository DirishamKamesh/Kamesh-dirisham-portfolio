import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const RESUME_RELATIVE_PATH = [
  'public',
  'assets',
  'aistudio',
  'Dirisham_Kamesh___Frontend_Developer_Intern_Resume__1__9dca12ff.pdf',
];
const RESUME_UPLOAD_FILENAME =
  'Dirisham_Kamesh_Frontend_Developer_Intern_Resume.pdf';
const MAX_TITLE_LENGTH = 200;
const MAX_CONTENT_LENGTH = 50000;

interface DocsStructuralElement {
  paragraph?: {
    elements?: Array<{
      textRun?: {
        content?: string;
      };
    }>;
  };
}

function getBearerHeader(req: NextRequest): string | null {
  const auth = req.headers.get('Authorization')?.trim();
  if (!auth || !auth.toLowerCase().startsWith('bearer ')) {
    return null;
  }
  const tokenValue = auth.slice(7).trim();
  return tokenValue.length > 0 ? `Bearer ${tokenValue}` : null;
}

function extractPlainTextFromDoc(docData: {
  body?: { content?: DocsStructuralElement[] };
}): string {
  const elements = docData?.body?.content ?? [];
  const chunks: string[] = [];

  for (const el of elements) {
    if (el.paragraph?.elements) {
      for (const run of el.paragraph.elements) {
        if (run.textRun?.content) {
          chunks.push(run.textRun.content);
        }
      }
    }
  }

  return chunks.join('').trim();
}

export async function GET(req: NextRequest) {
  const token = getBearerHeader(req);
  if (!token) {
    return NextResponse.json(
      { error: 'Unauthorized: valid Bearer token required' },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(req.url);
  const documentId = searchParams.get('documentId')?.trim();

  try {
    if (documentId) {
      if (!/^[a-zA-Z0-9_-]+$/.test(documentId)) {
        return NextResponse.json(
          { error: 'Invalid documentId format' },
          { status: 400 }
        );
      }

      const docRes = await fetch(
        `https://docs.googleapis.com/v1/documents/${encodeURIComponent(documentId)}`,
        {
          headers: { Authorization: token },
        }
      );

      const docData = await docRes.json();
      if (!docRes.ok) {
        return NextResponse.json(
          { error: docData?.error?.message || 'Failed to read Google Doc' },
          { status: docRes.status }
        );
      }

      const plainText = extractPlainTextFromDoc(docData);
      return NextResponse.json({
        documentId: docData.documentId,
        title: docData.title,
        revisionId: docData.revisionId,
        plainText,
      });
    }

    const query = encodeURIComponent(
      "mimeType='application/vnd.google-apps.document' and trashed=false"
    );
    const fields = encodeURIComponent(
      'files(id,name,modifiedTime,webViewLink)'
    );
    const driveRes = await fetch(
      `https://www.googleapis.com/drive/v3/files?q=${query}&pageSize=10&orderBy=modifiedTime desc&fields=${fields}`,
      {
        headers: { Authorization: token },
      }
    );

    const driveData = await driveRes.json();
    if (!driveRes.ok) {
      return NextResponse.json(
        { error: driveData?.error?.message || 'Failed to list Google Docs' },
        { status: driveRes.status }
      );
    }

    return NextResponse.json({
      files: driveData.files ?? [],
    });
  } catch (err) {
    console.error('Google Docs GET API error:', err);
    return NextResponse.json(
      { error: 'Internal server error communicating with Google Docs API' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const token = getBearerHeader(req);
  if (!token) {
    return NextResponse.json(
      { error: 'Unauthorized: valid Bearer token required' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { action, title, content, documentId } = body as {
      action?: string;
      title?: string;
      content?: string;
      documentId?: string;
    };

    if (
      action !== 'create' &&
      action !== 'append' &&
      action !== 'uploadResumePdf'
    ) {
      return NextResponse.json(
        { error: 'Unsupported action. Expected create, append, or uploadResumePdf.' },
        { status: 400 }
      );
    }

    if (title !== undefined && typeof title !== 'string') {
      return NextResponse.json(
        { error: 'title must be a string' },
        { status: 400 }
      );
    }

    if (content !== undefined && typeof content !== 'string') {
      return NextResponse.json(
        { error: 'content must be a string' },
        { status: 400 }
      );
    }

    if (title && title.length > MAX_TITLE_LENGTH) {
      return NextResponse.json(
        { error: `title exceeds maximum length of ${MAX_TITLE_LENGTH} characters` },
        { status: 400 }
      );
    }

    if (content && content.length > MAX_CONTENT_LENGTH) {
      return NextResponse.json(
        { error: `content exceeds maximum length of ${MAX_CONTENT_LENGTH} characters` },
        { status: 400 }
      );
    }

    if (action === 'uploadResumePdf') {
      const pdfPath = path.join(process.cwd(), ...RESUME_RELATIVE_PATH);
      const pdfBuffer = await fs.readFile(pdfPath);
      const boundary = '-------314159265358979323846';
      const metadata = JSON.stringify({
        name: title?.trim() || RESUME_UPLOAD_FILENAME,
        mimeType: 'application/pdf',
      });

      const multipartStart = Buffer.from(
        `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n--${boundary}\r\nContent-Type: application/pdf\r\n\r\n`,
        'utf-8'
      );
      const multipartEnd = Buffer.from(`\r\n--${boundary}--`, 'utf-8');
      const multipartBody = Buffer.concat([
        multipartStart,
        pdfBuffer,
        multipartEnd,
      ]);

      const uploadRes = await fetch(
        'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink',
        {
          method: 'POST',
          headers: {
            Authorization: token,
            'Content-Type': `multipart/related; boundary=${boundary}`,
          },
          body: multipartBody,
        }
      );

      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) {
        return NextResponse.json(
          {
            error:
              uploadData?.error?.message ||
              'Failed to upload Resume PDF to Google Drive',
          },
          { status: uploadRes.status }
        );
      }

      return NextResponse.json({
        success: true,
        fileId: uploadData.id,
        title: uploadData.name,
        webViewLink:
          uploadData.webViewLink ||
          `https://drive.google.com/file/d/${uploadData.id}/view`,
      });
    }

    if (action === 'append') {
      const trimmedDocId = documentId?.trim();
      if (!trimmedDocId || !/^[a-zA-Z0-9_-]+$/.test(trimmedDocId) || !content?.trim()) {
        return NextResponse.json(
          { error: 'Valid documentId and non-empty content are required for append' },
          { status: 400 }
        );
      }

      const updateRes = await fetch(
        `https://docs.googleapis.com/v1/documents/${encodeURIComponent(trimmedDocId)}:batchUpdate`,
        {
          method: 'POST',
          headers: {
            Authorization: token,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            requests: [
              {
                insertText: {
                  endOfSegmentLocation: { segmentId: '' },
                  text: `\n\n${content}`,
                },
              },
            ],
          }),
        }
      );

      const updateData = await updateRes.json();
      if (!updateRes.ok) {
        return NextResponse.json(
          {
            error:
              updateData?.error?.message || 'Failed to update Google Document',
          },
          { status: updateRes.status }
        );
      }

      return NextResponse.json({
        success: true,
        documentId: trimmedDocId,
        webViewLink: `https://docs.google.com/document/d/${trimmedDocId}/edit`,
      });
    }

    // Explicit action === 'create'
    const docTitle = (
      title?.trim() || 'Dirisham Kamesh — Frontend Developer Intern Resume'
    ).slice(0, MAX_TITLE_LENGTH);
    const createRes = await fetch('https://docs.googleapis.com/v1/documents', {
      method: 'POST',
      headers: {
        Authorization: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title: docTitle }),
    });

    const createData = await createRes.json();
    if (!createRes.ok) {
      return NextResponse.json(
        {
          error:
            createData?.error?.message || 'Failed to create Google Document',
        },
        { status: createRes.status }
      );
    }

    const newDocId: string = createData.documentId;

    if (content && content.trim().length > 0) {
      const batchRes = await fetch(
        `https://docs.googleapis.com/v1/documents/${encodeURIComponent(newDocId)}:batchUpdate`,
        {
          method: 'POST',
          headers: {
            Authorization: token,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            requests: [
              {
                insertText: {
                  location: { index: 1 },
                  text: content,
                },
              },
            ],
          }),
        }
      );

      if (!batchRes.ok) {
        const batchErr = await batchRes.json();
        return NextResponse.json(
          {
            error:
              batchErr?.error?.message ||
              'Document created, but failed to write initial content',
          },
          { status: batchRes.status }
        );
      }
    }

    return NextResponse.json({
      success: true,
      documentId: newDocId,
      title: createData.title,
      webViewLink: `https://docs.google.com/document/d/${newDocId}/edit`,
    });
  } catch (err) {
    console.error('Google Docs POST API error:', err);
    return NextResponse.json(
      { error: 'Internal server error communicating with Google Docs API' },
      { status: 500 }
    );
  }
}
