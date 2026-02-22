import { Auth0Client } from '@auth0/nextjs-auth0/server';
import { NextResponse } from 'next/dist/server/web/spec-extension/response';

export const auth0 = new Auth0Client({
  async onCallback(error, context, session) {
    const appBaseUrl = process.env.APP_BASE_URL;

    // redirect the user to a custom error page
    if (error) {
      return NextResponse.redirect(
        new URL(`/error?error=${error.message}`, appBaseUrl)
      );
    }

    // complete the redirect to the provided returnTo URL
    return NextResponse.redirect(
      new URL(context.returnTo || "/", appBaseUrl)
    );
  }
});