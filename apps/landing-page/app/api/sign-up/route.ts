import {NextRequest, NextResponse} from "next/server";

const roles = ["client" , "freelancer"];
type SignupRole = (typeof roles)[number];

function redirectToError(request: NextRequest, reason: string) {
    const errorUrl = new URL("/error", request.url);
    errorUrl.searchParams.set("reason", reason);
    return NextResponse.redirect(errorUrl);
}


function isSignupRole(value : string | null): value is SignupRole {
  return roles.some((role) => role === value)
}



export async function GET (request: NextRequest) {
    const token = request.nextUrl.searchParams.get("token");
    const role = request.nextUrl.searchParams.get("role");
    const secretKey = process.env.CLIENT_SECRET_KEY;

    if (!token || !role) {
        return redirectToError(request, "Missing token or role");
    }

    if(!isSignupRole(role)) {
        return redirectToError(request, "Invalid role");
    }

    if(!secretKey || token !== secretKey) {
        console.error("Invalid token or secret key not set");
        return redirectToError(request, "Invalid token");
    }

    
}