import { logoutResponse } from "@/hooks/global/use-logout"
import { isSameOrigin, localizedError } from "@/modules/auth/server/http"

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return localizedError(403, "invalid_origin", "api.invalid_origin")
  }

  return logoutResponse(request)
}
