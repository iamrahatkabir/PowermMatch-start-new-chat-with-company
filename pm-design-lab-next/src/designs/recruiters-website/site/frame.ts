/** Width of version A's lined frame (Mixpanel style). The header, client band and platform section share it
 *  so the logo, CTA and section lines all sit on the same vertical lines. */
export const FRAME_WIDTH = 'mx-auto w-full max-w-[1600px] sm:w-[calc(100%-3rem)] lg:w-[calc(100%-5rem)]'

/** Content width for every section (owner, 17.12.2026): the same left and right edges as the navbar's logo and button,
 *  16 px side padding on phones. Use this instead of max-w-6xl / max-w-7xl containers. */
export const SITE_CONTAINER = `${FRAME_WIDTH} px-4 sm:px-0`
