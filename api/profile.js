// POST-only same-origin proxy. PINs and session tokens are never placed in URLs.
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") return res.status(405).json({ok:false,error:"method_not_allowed"});
  const endpoint = process.env.STUDYGAMES_SHEET_API_URL;
  if (!endpoint) return res.status(503).json({ok:false,error:"not_configured"});
  let url;
  try {url = new URL(endpoint);}
  catch {return res.status(503).json({ok:false,error:"not_configured"});}
  if(url.protocol!=="https:"||url.hostname!=="script.google.com"||
     !/^\/macros\/s\/[^/]+\/exec$/.test(url.pathname))
    return res.status(503).json({ok:false,error:"not_configured"});
  try{
    const body=typeof req.body==="string"?JSON.parse(req.body):req.body;
    if(!body||typeof body!=="object"||Array.isArray(body)||
       !["check","create","login","resume","save","logout"].includes(body.action))
      return res.status(400).json({ok:false,error:"invalid_request"});
    const payload=JSON.stringify(body);
    if(payload.length>190000)return res.status(413).json({ok:false,error:"payload_too_large"});
    const response=await fetch(url.toString(),{
      method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},
      body:payload,redirect:"follow",signal:AbortSignal.timeout(20000)
    });
    if(!response.ok)throw Error("Apps Script unavailable");
    const data=await response.json();
    if(!data||typeof data!=="object"||typeof data.ok!=="boolean")
      throw Error("Invalid backend response");
    return res.status(200).json(data);
  }catch(err){
    console.error("StudyGames profile service unavailable",err instanceof Error?err.name:"unknown");
    return res.status(502).json({ok:false,error:"service_unavailable"});
  }
}
