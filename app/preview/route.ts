import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const fileUrl = searchParams.get('file')

  if (!fileUrl) {
    return new NextResponse('No file URL provided', { status: 400 })
  }

  try {
    const res = await fetch(fileUrl)
    
    if (!res.ok) {
      return new NextResponse('Failed to fetch file from CDN', { status: res.status })
    }

    const html = await res.text()

    return new NextResponse(html, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
    })
  } catch (error) {
    return new NextResponse('Error fetching HTML file', { status: 500 })
  }
}
