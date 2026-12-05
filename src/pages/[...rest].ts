import type { APIRoute } from "astro";

export const prerender = false;

export const ALL: APIRoute = ({ redirect }) => redirect("/", 307);
