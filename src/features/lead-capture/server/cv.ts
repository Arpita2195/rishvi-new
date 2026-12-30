import 'server-only'

const startsWith = (bytes: Buffer, ...start: number[]) => bytes.subarray(0, start.length).equals(Buffer.from(start))

/** Whether the content of a file is what its name says: a name is quickly changed. Files with Word macros are refused. */
export async function isRealCv(file: File): Promise<boolean> {
  const bytes = Buffer.from(await file.arrayBuffer())
  const name = file.name.toLowerCase()
  if (name.endsWith('.pdf')) return bytes.subarray(0, 1024).includes('%PDF-')
  if (name.endsWith('.doc')) return startsWith(bytes, 0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1)
  // DOCX is a ZIP archive, which lists the names of its parts as plain text
  return startsWith(bytes, 0x50, 0x4b, 0x03, 0x04) && bytes.includes('word/document') && !bytes.includes('vbaProject.bin')
}

/** The file for a mail. It is never stored or logged. */
export async function asAttachment(file: File) {
  const ending = file.name.slice(file.name.lastIndexOf('.')).toLowerCase()
  const name = file.name.slice(0, -ending.length).replace(/[^\p{L}\p{N} _-]+/gu, ' ').trim().slice(0, 80)
  return { name: (name || 'CV') + ending, content: Buffer.from(await file.arrayBuffer()).toString('base64') }
}
