export async function onRequestPost(context) {
  try {
    // Membaca kiriman data transaksi dari frontend
    const dataTransaksi = await context.request.json();
    
    // LOGIKA LANJUTAN: Di sini nanti kamu memasukkan kodenya untuk save ke Cloudflare D1 / Supabase
    // Contoh: await context.env.DB.prepare("INSERT INTO...").run()
    
    console.log("Data berhasil diterima server:", dataTransaksi);

    return new Response(JSON.stringify({ status: "success", message: `${dataTransaksi.length} data disinkronkan.` }), {
      headers: { "Content-Type": "application/json" },
      status: 200
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      headers: { "Content-Type": "application/json" },
      status: 500
    });
  }
}