import Link from "next/link";
import Image from "next/image";

export default function Order() {
    return (
        <section
            id="about"
            className="scroll-mt-16 border-t border-brand/20 bg-brand/5"
        >
            <div className="mx-auto max-w-3xl px-6 py-16">
                <h2 className="mb-4 text-2xl font-bold tracking-tight text-brand">
                    Telli Judoakadeemia spordidress
                </h2>

                <p className="mb-4 text-zinc-600">
                    Tellimiseks on saadaval dressikomplekt (jakk + püksid). Samuti saab tellida t-särki.
                </p>
                <div className="grid grid-cols-1 justify-items-center gap-4 sm:grid-cols-3">
                    <div className="relative aspect-[2/3] w-2/3 overflow-hidden rounded-lg sm:w-full">
                        <Image
                            src="/front.jpeg"
                            alt="Judoakadeemia spordidress – eest"
                            fill
                            className="object-cover object-top"
                            priority
                            sizes="(max-width: 640px) 66vw, 33vw"
                        />
                    </div>

                    <div className="relative aspect-[2/3] w-2/3 overflow-hidden rounded-lg sm:w-full">
                        <Image
                            src="/pants.jpg"
                            alt="Judoakadeemia spordipüksid"
                            fill
                            className="object-cover object-top"
                            sizes="(max-width: 640px) 66vw, 33vw"
                        />
                    </div>

                    <div className="relative aspect-[2/3] w-2/3 overflow-hidden rounded-lg sm:w-full">
                        <Image
                            src="/back.jpeg"
                            alt="Judoakadeemia spordidress – tagant"
                            fill
                            className="object-cover object-top"
                            sizes="(max-width: 640px) 66vw, 33vw"
                        />
                    </div>
                </div>

            <br/>

                <div className="text-center">
                    <Link
                        href="https://docs.google.com/forms/d/e/1FAIpQLSf-Mwg9nYz4GLnRAl5cnonIYJM2wfdN9C0-qE1u8SaD90vYZw/viewform?pli=1"
                        className="inline-block rounded bg-brand px-5 py-2 hover:bg-brand-hover"
                    >
                        Telli spordidress
                    </Link>
                </div>
            </div>
        </section>
    );
}
