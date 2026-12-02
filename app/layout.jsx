import "./google-name.css";
import "./globals.css";
const originalMetadata = {"title": "ルフュージュ｜沖縄・那覇 栄町・店舗案内", "description": "安里駅から徒歩3分、那覇・栄町のビストロ「ルフュージュ」。フレンチと中華を楽しむ夕食を、カウンターやテーブルで。17時から深夜0時まで、友人との食事や旅先の夜にお立ち寄りください。", "alternates": {"canonical": "https://refuge-naha.vercel.app/"}, "robots": {"index": true, "follow": true}, "openGraph": {"title": "ルフュージュ｜沖縄・那覇 栄町", "description": "安里駅から徒歩3分、那覇・栄町のビストロ「ルフュージュ」。フレンチと中華を楽しむ夕食を、カウンターやテーブルで。17時から深夜0時まで、友人との食事や旅先の夜にお立ち寄りください。", "url": "https://refuge-naha.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://refuge-naha.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "ルフュージュ", "description": "安里駅から徒歩3分、那覇・栄町のビストロ「ルフュージュ」。フレンチと中華を楽しむ夕食を、カウンターやテーブルで。17時から深夜0時まで、友人との食事や旅先の夜にお立ち寄りください。"}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"ルフュージュ (Refuge) 那覇｜フレンチ&中華ビストロ", openGraph:{...originalMetadata.openGraph,title:"ルフュージュ (Refuge) 那覇｜フレンチ&中華ビストロ"},twitter:{...originalMetadata.twitter,title:"ルフュージュ (Refuge) 那覇｜フレンチ&中華ビストロ"}};
