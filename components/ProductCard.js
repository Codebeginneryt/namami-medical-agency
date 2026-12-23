import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product, priority = false }) {
  return (
    <Link
      href={`/products/${encodeURIComponent(product.slug || product.sku || product.id)}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-[#b9cfe3] hover:shadow-card"
    >
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#eaf2f8] to-[#f7fafc]">
        <Image
          src={product.thumb || product.image}
          alt={`${product.name} — ${product.category}`}
          width={320}
          height={320}
          sizes="(max-width: 600px) 45vw, 230px"
          loading={priority ? "eager" : "lazy"}
          priority={priority}
          placeholder={product.blurDataURL ? "blur" : "empty"}
          blurDataURL={product.blurDataURL}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-navy px-2 py-1 text-[0.68rem] font-bold uppercase tracking-wide text-white">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="text-[0.7rem] font-bold uppercase tracking-wider text-accent">
          {product.category}
        </span>
        <h3 className="text-[1.02rem] font-semibold leading-snug tracking-tight text-navy">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-sm text-muted">{product.composition}</p>
        <div className="mt-auto pt-2.5 text-sm font-bold text-navy">
          View details →
        </div>
      </div>
    </Link>
  );
}
