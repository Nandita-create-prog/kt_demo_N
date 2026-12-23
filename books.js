import * as cheerio from "cheerio";

const TARGET_URL = "https://books.toscrape.com/";

export async function GET() {
    try {
        const response = await fetch(TARGET_URL);
        if (!response.ok) {
            return Response.json(
                { error: `Failed to fetch books (HTTP ${response.status})` },
                { status: 502 }
            );
        }

        const html = await response.text();
        const $ = cheerio.load(html);
        const books = [];

        $("article.product_pod").each((_, el) => {
            const title = $(el).find("h3 a").attr("title")?.trim() ?? "";
            const price = $(el).find(".price_color").text().trim();
            books.push({ title, price });
        });

        return Response.json(books);
    } catch (err) {
        return Response.json(
            { error: "Failed to scrape books." },
            { status: 502 }
        );
    }
}
