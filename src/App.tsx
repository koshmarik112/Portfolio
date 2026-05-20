import { motion } from "framer-motion";

const certificates = [
  {
    title: "2 5213220162739652048 page 0001",
    imageUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/000_0351dcbd.jpg",
    sourceUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/000_0351dcbd.jpg",
  },
  {
    title: "stepik certificate 1111 05a5876 page 0001",
    imageUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/001_8ea7b7fa.jpg",
    sourceUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/001_8ea7b7fa.jpg",
  },
  {
    title: "stepik certificate 188355 da53b91",
    imageUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/002_5b52262d.jpg",
    sourceUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/002_5b52262d.jpg",
  },
  {
    title: "stepik certificate 214271 5798bf6",
    imageUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/003_4295846d.jpg",
    sourceUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/003_4295846d.jpg",
  },
  {
    title: "stepik certificate 63054 64d442d",
    imageUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/004_b406ad70.jpg",
    sourceUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/004_b406ad70.jpg",
  },
  {
    title: "Diplom ucastnika DIKTANT POBEDY 2024",
    imageUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/005_5be7c10c.jpg",
    sourceUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/005_5be7c10c.jpg",
  },
  {
    title: "certificate 1 page 0001",
    imageUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/006_db4b3523.jpg",
    sourceUrl: "https://хостинг-картинок.рф/i/c0935b6f-41b5-49b3-98e4-013f0a18efdd/006_db4b3523.jpg",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative flex min-h-[82vh] items-end overflow-hidden">
        <img
          src="/images/hero-certificates.jpg"
          alt="Certificates background"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative mx-auto w-full max-w-6xl px-6 py-16 md:px-10 md:py-24">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-sm tracking-[0.24em] text-zinc-300"
          >
            PORTFOLIO
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mt-3 text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl"
          >
            Vladislav Kurkov
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-4 max-w-xl text-zinc-200"
          >
            Certificates and achievements.
          </motion.p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-14 md:px-10 md:py-16">
        <h2 className="text-lg font-medium tracking-tight">Certificates</h2>
        <div className="mt-6 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {certificates.map((certificate, index) => (
            <motion.a
              key={certificate.sourceUrl}
              href={certificate.sourceUrl}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="group mb-6 inline-block w-full break-inside-avoid"
            >
              <div className="border border-zinc-800 bg-zinc-900/60 p-2 transition group-hover:border-zinc-600">
                <img
                  src={certificate.imageUrl}
                  alt={certificate.title}
                  loading="lazy"
                  className="h-auto w-full object-contain"
                />
              </div>
              <p className="mt-2 truncate text-sm text-zinc-300">{certificate.title}</p>
            </motion.a>
          ))}
        </div>
      </section>
    </div>
  );
}