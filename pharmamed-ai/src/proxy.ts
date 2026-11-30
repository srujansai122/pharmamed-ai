import { NextRequest,NextResponse } from "next/server";
import { auth } from "./auth";

export async function proxy(req:NextRequest) 
{
    const pathName=req.nextUrl.pathname;
    const publicRoutes=["/login","/register","/api/auth","/favicon.ico","/_next"];
    const session=await auth()
    if(publicRoutes.some(route=>pathName.startsWith(route)))
    {
        return NextResponse.next();
    }
    if(!session)
    {
        const loginUrl=new URL("/login",req.url);
        loginUrl.searchParams.set("callbackUrl",req.url);
        return NextResponse.redirect(loginUrl);
    }
    const role=session.user?.role;

    if(role!=="user" && pathName.startsWith("/user"))
    {
        return NextResponse.redirect(new URL("/unauthorized",req.url));
    }

    if(role!=="deliveryBoy" && pathName.startsWith("/delivery"))
    {
        return NextResponse.redirect(new URL("/unauthorized",req.url));
    }
     if(role!=="admin" && pathName.startsWith("/admin"))
    {
        return NextResponse.redirect(new URL("/unauthorized",req.url));
    }
    
    return NextResponse.next();
}


export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
}
