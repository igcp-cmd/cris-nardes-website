import imgBannerDesktop from "@assets/vaquinha-banner-desktop.webp";
import imgCrisCow       from "@assets/vaquinha-cris.webp";
import imgQR            from "@assets/vaquinha-qrcode.png";

const VAQUINHA_URL = "https://apoiar.me/crisnardes";
const BLUE = "#005de4";

export default function Vaquinha() {
  return (
    <section className="w-full overflow-hidden">

      {/* ────────────────── DESKTOP (md+) ────────────────── */}
      <a
        href={VAQUINHA_URL}
        target="_blank"
        rel="noreferrer"
        className="hidden md:block w-full"
        aria-label="Contribua com nossa vaquinha – Cris Nardes"
      >
        <img
          src={imgBannerDesktop}
          alt="Contribua com nossa Vaquinha – Cris Nardes"
          className="w-full h-auto block"
        />
      </a>

      {/* ────────────────── MOBILE (<md) ────────────────── */}
      <a
        href={VAQUINHA_URL}
        target="_blank"
        rel="noreferrer"
        className="md:hidden block w-full select-none"
        style={{ backgroundColor: BLUE }}
        aria-label="Contribua com nossa vaquinha – Cris Nardes"
      >

        {/* ── Título ── */}
        <div className="text-center px-6 pt-8 pb-3">
          <p
            className="font-sans font-semibold uppercase tracking-[0.22em] mb-2"
            style={{ color: "rgba(255,255,255,0.6)", fontSize: "max(10px, 2.6vw)" }}
          >
            Apoie a campanha
          </p>
          <div
            className="font-black font-serif uppercase"
            style={{ fontSize: "max(42px, 12.5vw)", lineHeight: 0.88 }}
          >
            <div className="text-white">CONTRIBUA</div>
            <div className="text-white">COM NOSSA</div>
            <div style={{ color: "#fcff00" }}>VAQUINHA</div>
          </div>
        </div>

        {/*
          ── Foto da Cris ──
          PNG com transparência real (alpha 0-255, medido via PIL).
          Cris está em x=1344-2120 (center 49%), y=64-1176 do asset 3543×1181.
          object-cover + objectPosition '49% center': escala pela altura do
          container (scale≈0.212, displayed width≈751px) e centraliza em Cris.
          O fundo azul da seção aparece através da transparência — sem gradientes.
        */}
        <div
          style={{
            width: "100%",
            height: "clamp(220px, 68vw, 280px)",
            overflow: "hidden",
          }}
        >
          <img
            src={imgCrisCow}
            alt="Cris Nardes com vaquinha"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "49% center",
              display: "block",
            }}
          />
        </div>

        {/* ── Botão CTA ── */}
        <div className="px-5 pb-3">
          <span
            className="flex items-center justify-center w-full font-black font-sans uppercase bg-white"
            style={{
              color: BLUE,
              fontSize: "max(13px, 3.4vw)",
              letterSpacing: "0.08em",
              padding: "14px 0",
              boxShadow: "4px 4px 0 0 #fcff00",
            }}
          >
            apoie a campanha
          </span>
        </div>

        {/* ── Divisor ── */}
        <div
          className="mx-5 mb-4"
          style={{ height: 1, backgroundColor: "rgba(255,255,255,0.14)" }}
        />

        {/* ── QR row ── */}
        <div className="flex flex-col items-center gap-3 px-5 pb-8">
          {/* Label */}
          <p
            className="font-black font-sans text-white text-center"
            style={{ fontSize: "max(15px, 4.2vw)", lineHeight: 1.3 }}
          >
            Doe também pelo QR CODE
          </p>

          <img
            src={imgQR}
            alt="QR Code para doação"
            style={{ width: 140, height: 140, display: "block" }}
          />
        </div>

      </a>
    </section>
  );
}
