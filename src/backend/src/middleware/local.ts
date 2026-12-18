export class LabError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message)
  }
}

export function verifyRequest(request: Request): void {
  const h = request.headers
  const host = h.get('host') ?? ''
  if (!/^(127\.0\.0\.1|localhost)(:\d{1,5})?$/.test(host)) {
    throw new LabError(403, 'Chỉ sử dụng trên máy cục bộ.')
  }
  if (request.method === 'GET') return
  if (
    h.get('origin') !== `http://${host}` ||
    h.get('x-cellguard') !== 'lab' ||
    h.get('content-type')?.split(';')[0] !== 'application/json'
  ) {
    throw new LabError(403, 'Thao tác chỉ được phép từ giao diện lab.')
  }
  if (Number(h.get('content-length')) > 2048 || h.has('transfer-encoding')) {
    throw new LabError(413, 'Yêu cầu quá lớn.')
  }
}
