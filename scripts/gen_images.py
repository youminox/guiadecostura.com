#!/usr/bin/env python3
"""
Genera imágenes fotorrealistas y diversas para guiadecostura.com vía la Edge Function guiadecostura-images
(Supabase charlielingan → OpenAI ChatGPT Image API con quality="medium") y las comprime en WebP
ligeros (<= 68 KB, estrictamente < 100 KB) en public/img/.

Uso:
  python3 scripts/gen_images.py home        # genera las 21 imágenes de la Home y de los 12 silos
  python3 scripts/gen_images.py articles    # genera imágenes individuales por artículo
  python3 scripts/gen_images.py one <slug> "<prompt>"
"""
import json, sys, io, pathlib, urllib.request, concurrent.futures as cf
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/guiadecostura-images"
TOKEN = "guiadecostura-img-2026"
RAW = ROOT / "scripts/.cache/raw"
RAW.mkdir(parents=True, exist_ok=True)

# 21 escenas fotográficas diversas (diferentes ángulos, materiales, proyectos e iluminación para que no se vean similares)
HOME_PROMPTS = {
    "home-hero-costura": "Three-quarter studio shot of a modern white computerized domestic sewing machine on a light oak table, stitching a folded indigo denim jeans hem next to cream linen curtain fabric, clear Class 15 bobbins, Schmetz needles and brass tailor shears, warm natural morning sunlight",
    "og-default": "An inviting sunlit home sewing studio workbench featuring a domestic sewing machine with wide extension table, colorful spools of polyester thread, clear Class 15 bobbins, low-shank presser feet and fabric swatches, editorial photography",
    "home-brother-cs7000x": "Eye-level photograph of a modern white computerized sewing machine with an attached wide quilting extension table and LCD screen on a Scandinavian wooden desk, sewing a clean straight seam on beige linen curtain fabric, soft morning daylight",
    "home-singer-4423": "Side-profile close-up of a charcoal grey heavy duty mechanical sewing machine with a stainless steel bedplate powering through a thick indigo denim jeans cuff with golden ochre topstitching thread, dramatic workshop light",
    "home-pantalones-jeans": "Macro close-up of hands guiding a folded blue denim jeans leg cuff around the free arm of a sewing machine using a size 100/16 jeans needle and leveling presser foot, crisp textile texture",
    "home-cortinas-hogar": "Wide editorial view of natural oatmeal linen curtain panels being sewn on a sewing machine equipped with a walking foot near a bright sunny living room window, yellow measuring tape and fabric clips on the table",
    "home-agujas-130-705h": "Macro overhead flat-lay of flat-shank 130/705 H domestic sewing machine needles with color-coded bands (blue for jeans, yellow for stretch, orange for jersey) resting on dark denim and cotton fabric with a thread spool",
    "home-bobinas-clase-15": "Extreme close-up of transparent plastic Class 15 sewing machine bobbins neatly wound with terracotta, navy, cream and gold polyester thread inside an organizer case next to an open top drop-in bobbin compartment",
    "home-prensatelas-cana-baja": "Overhead craftsman composition of gleaming stainless steel low-shank snap-on presser feet including an even-feed walking foot, rolled hem foot, zipper foot and buttonhole foot arranged on a green cutting mat",
    "cat-resenas-maquinas-de-coser": "A modern domestic sewing machine on a walnut table surrounded by test seams on denim, cotton and curtain linen, alongside a measuring tape and tailor chalk, warm natural daylight",
    "cat-comparativas": "Two distinct domestic sewing machines (one computerized white with LCD, one mechanical grey heavy duty) placed side by side on a wide oak table with fabric samples and bobbins",
    "cat-mejores-maquinas-y-accesorios": "Curated home sewing kit display on a bright table: a beginner sewing machine, a 32-piece presser foot box, Schmetz needle packs, Class 15 bobbins and 8-inch fabric shears",
    "cat-primera-maquina-y-principiantes": "Over-the-shoulder shot of a beginner's hands practicing a straight stitch on white cotton fabric with a printed seam guide on the needle plate, warm welcoming home light",
    "cat-arreglos-de-ropa-y-pantalones": "Close-up of navy dress trousers and folded denim jeans pinned at the hem with a metal sewing gauge ruler, tailor chalk and a sewing machine in the soft background",
    "cat-cortinas-y-costura-del-hogar": "Draped linen and blackout curtain fabric with pleater tape and decorative cushion covers on a large wooden sewing table next to a domestic sewing machine",
    "cat-agujas-compatibles-y-calibres": "Macro studio shot of a newly installed flat-shank sewing machine needle threaded with terracotta thread above a millimeter-marked metal needle plate",
    "cat-bobinas-canillas-y-enhebrado": "Close-up of a finger placing a clear Class 15 bobbin in counterclockwise P-direction into a horizontal top drop-in bobbin case of a sewing machine",
    "cat-prensatelas-compatibles-y-usos": "Macro angle of an even-feed walking foot attached to a low-shank sewing machine feeding two thick layers of quilted and curtain fabric evenly",
    "cat-ajuste-de-tension-y-solucion-de-problemas": "Close-up of a hand turning the numbered upper thread tension dial set at 4.5 on a sewing machine next to a sample swatch showing a balanced lockstitch",
    "cat-telas-hilos-y-puntadas": "Vibrant rows of Gütermann polyester thread spools paired with stacked swatches of denim, linen, jersey knit, velvet and cotton poplin in natural daylight",
    "cat-mantenimiento-cuidado-y-taller": "Top-down close-up of an open sewing machine needle plate being gently cleaned of lint with a small white bristle brush next to a rotary cutter and shears",
    # 36 variantes temáticas diversas por subtema, ángulo, luz y superficie (evita imágenes repetidas entre artículos)
    "scene-resenas-2": "Overhead flat-lay of a compact mechanical white sewing machine on a green self-healing cutting mat with stitched cotton test swatches, a seam ripper and glass-head pins, crisp studio daylight",
    "scene-resenas-3": "Side-profile macro of a heavy-duty grey sewing machine foot and needle bar piercing layered canvas fabric on a dark walnut workbench, warm amber task lamp lighting",
    "scene-resenas-4": "Eye-level lifestyle shot of a computerized sewing machine with push-button stitch selectors and start-stop button in a bright minimalist apartment studio with potted plants",
    "scene-comparativas-2": "Split-composition overhead photo comparing a metal drop-in bobbin case and a front-loading vertical metal bobbin case on a light birch table with a millimeter caliper",
    "scene-comparativas-3": "Close-up of two different sewing machine presser feet (a standard zigzag J foot and an even-feed walking foot) resting side by side on indigo denim and oatmeal linen",
    "scene-comparativas-4": "Three-quarter view of two sewing test panels—one on stretchy jersey knit with a zigzag stitch and one on heavy denim with ochre topstitching—next to thread spools",
    "scene-mejores-2": "Neatly organized wooden sewing box open on a linen tablecloth filled with Schmetz needle cases, colorful Class 15 bobbins, brass thimble, measuring tape and seam ripper",
    "scene-mejores-3": "Modern sunlit sewing corner with an ergonomic sewing table, a portable sewing machine, an acrylic quilting extension table and a mini steam iron on a wool pressing mat",
    "scene-mejores-4": "Close-up flat-lay of essential beginner sewing accessories: rotary cutter, acrylic patchwork ruler, fabric clips, tailor shears and polyester thread cones",
    "scene-principiantes-2": "Close-up of hands winding thread onto a clear Class 15 bobbin on the top spindle of a modern beginner sewing machine, warm afternoon window light",
    "scene-principiantes-3": "Detailed angle of a finger pressing the automatic needle threader lever on a domestic sewing machine to pull thread through the eye of the needle",
    "scene-principiantes-4": "Foot pedal controller of a domestic sewing machine on a hardwood floor next to a sewing table with simple cotton tote bag pieces pinned together",
    "scene-pantalones-2": "Macro shot of a blind hem presser foot guiding a folded navy wool dress trouser cuff on a sewing machine, tailor chalk marks visible on the fabric",
    "scene-pantalones-3": "Overhead view of a pair of blue jeans on an oak table with the original distressed hem detached and pinned ready for a Euro-hem alteration with golden denim thread",
    "scene-pantalones-4": "Close-up of a metal zipper foot stitching a brass zipper fly on heavy cotton chino trousers, crisp editorial lighting",
    "scene-cortinas-2": "Hands pinning white header pleater tape along the top edge of a thick sage-green blackout curtain panel on a wide wooden dining table",
    "scene-cortinas-3": "Close-up of a sewing machine stitching a wide 10-centimeter bottom double hem on sheer white voile curtain fabric using a fine 70/10 needle",
    "scene-cortinas-4": "Freshly sewn linen throw pillow cover with an invisible zipper resting next to matching curtain drapery and a domestic sewing machine",
    "scene-agujas-2": "Extreme macro of a twin double needle (aguja doble) mounted in a sewing machine needle bar sewing two parallel rows of stitching on a grey jersey t-shirt hem",
    "scene-agujas-3": "Close-up comparison of sewing machine needle points on a cream card: a sharp blue-band Jeans 100/16 needle, a rounded yellow-band Stretch needle and a purple Quilting needle",
    "scene-agujas-4": "Hands loosening the needle clamp screw with a small flat screwdriver to insert a flat-shank 130/705 H needle with the flat side facing the back",
    "scene-bobinas-2": "Close-up of a stainless steel vertical front-loading bobbin case (portabobinas metálico) held in a hand while pulling thread through its tension spring slot",
    "scene-bobinas-3": "Macro comparison on a wooden ruler between a flat-sided Class 15 bobbin (11.5 mm) and a slightly curved-side Class 15J bobbin",
    "scene-bobinas-4": "Top view of a transparent drop-in bobbin cover plate showing a half-full Class 15 bobbin spinning smoothly during a straight stitch",
    "scene-prensatelas-2": "Macro shot of a narrow rolled hem presser foot (prensatelas de dobladillo enrollado) curling the edge of a silky coral scarf fabric under the needle",
    "scene-prensatelas-3": "Close-up of a one-step automatic buttonhole sliding foot measuring a mother-of-pearl shirt button in its rear bracket while stitching a buttonhole",
    "scene-prensatelas-4": "Detailed side view of a snap-on low-shank presser foot holder releasing a metal zigzag foot with a touch of the rear black lever",
    "scene-tension-2": "Macro photograph of the underside of a cotton fabric swatch showing thread birdnesting loops next to a seam ripper and a tension dial diagram",
    "scene-tension-3": "Close-up of a sewing machine upper thread path showing the thread passing firmly between the metallic tension discs and up through the take-up lever",
    "scene-tension-4": "Two stitched fabric samples side by side: one puckered thin fabric and one smooth flat seam after adjusting presser foot pressure and stitch length",
    "scene-telas-2": "Close-up of a stretch lightning stitch and narrow zigzag stitch being sewn on stretchy ribbed jersey knit fabric with pastel polyester thread",
    "scene-telas-3": "Macro shot of a non-stick white PTFE Teflon presser foot gliding over faux leather vinyl fabric without sticking, warm workshop lighting",
    "scene-telas-4": "Layered quilt sandwich (cotton top, batting and backing) being stitched with decorative honeycomb and overcast stitches on a computerized machine",
    "scene-mantenimiento-2": "Close-up of a precision oiler dropper applying a tiny drop of clear sewing machine oil to the metal hook race after removing the needle plate",
    "scene-mantenimiento-3": "Bright LED task lamp illuminating a tidy home sewing desk with a protective dust cover, magnetic pin dish and labeled drawer of bobbins and needles",
    "scene-mantenimiento-4": "Close-up of a screwdriver removing the two metal screws of a sewing machine throat plate to reveal the feed dogs for routine cleaning",
    # 25 nuevas escenas diversas para los 5 nuevos clusters de la expansión (+200 artículos)
    "cat-overlock-y-remalladoras": "Three-quarter studio shot of a white 4-thread domestic serger overlock machine with four colorful thread cones trimming and overcasting a cotton jersey knit fabric edge on a Scandinavian oak worktable, soft natural morning window daylight",
    "scene-overlock-2": "Macro close-up shot (85mm f/2.8) of the open front looper cover of a domestic overlock serger showing color-coded threading paths, metallic loopers, and long angled threading tweezers on a warm walnut workbench, crisp neutral studio lighting",
    "scene-overlock-3": "Overhead flat-lay composition (35mm) of four polyester overlock thread cones tied with tiny overhand knots beside Schmetz ELx705 serger needle pack and colorful fabric clips on a green self-healing cutting mat",
    "scene-overlock-4": "Side-profile studio shot of a delicate coral chiffon ruffle edge finished with a tight rolled hem stitch under a serger presser foot on natural cream linen surface, warm golden afternoon sunlight",
    "scene-overlock-5": "Eye-level lifestyle photograph of a sunlit modern home sewing corner featuring both a white computerized sewing machine and a compact serger overlock machine side by side with athletic knit fabric swatches",
    "cat-patronaje-corte-y-moldes": "Overhead flat-lay of a printed paper sewing pattern spread on linen fabric with grainline arrows, metal pattern weights, yellow Olfa 45mm rotary cutter and green self-healing cutting mat, crisp daylight",
    "scene-patronaje-2": "Three-quarter angle of transparent acrylic metric French curve and hip curve rulers resting on kraft pattern paper beside a flexible tailor measuring tape and chalk triangles",
    "scene-patronaje-3": "Close-up of hands rolling a 45mm rotary cutter smoothly along an acrylic patchwork ruler on a self-healing mat slicing clean strips of plaid cotton fabric",
    "scene-patronaje-4": "Eye-level shot of an unbleached cotton muslin toile mock-up bodice pinned on a linen dressmaker mannequin form with chalk fit notes in a bright atelier",
    "scene-patronaje-5": "Macro close-up of standard 8-inch stainless tailor shears next to serrated zig-zag pinking shears on woven cotton fabric and folded kraft pattern envelopes",
    "cat-costura-creativa-bolsos-y-accesorios": "Three-quarter editorial photo of a handmade reversible canvas and floral cotton tote bag with reinforced box-and-X stitched straps beside a zippered quilted makeup pouch on oak wood",
    "scene-creativa-2": "Overhead flat-lay of colorful satin hair scrunchies, a nine-patch cotton quilt block, and pastel plastic KAM snaps with hand setting pliers on natural cream linen",
    "scene-creativa-3": "Macro close-up of an inside corner of a canvas pouch pinched flat and stitched into a 3D boxed corner beside a clear acrylic quilting ruler and Wonder Clips",
    "scene-creativa-4": "Eye-level lifestyle shot of a quilted laptop sleeve, a linen dinner napkin with crisp mitered corner, and a roll-up canvas pencil organizer on a sunny wooden desk",
    "scene-creativa-5": "Side-profile shot of a walking foot guiding cotton fabric and foam stabilizer layers on a sewing machine while stitching parallel quilting lines",
    "cat-planchado-entretelas-y-acabados-profesionales": "Three-quarter studio shot of a compact coral Oliso mini steam iron resting on its silicone pad beside a felted wool pressing mat and plaid tailor's ham on a walnut table",
    "scene-planchado-2": "Macro close-up of a hardwood tailor's clapper pressing down on a steaming indigo denim jeans seam to flatten bulk beside Pellon SF101 woven fusible interfacing",
    "scene-planchado-3": "Close-up of an invisible zipper foot pressing open coiled zipper teeth along a navy dress seam next to a wooden point turner shaping a crisp shirt collar corner",
    "scene-planchado-4": "Overhead view of colorful Clover bias tape makers pulling pressed cotton bias strips smoothly beside brass grommet eyelets and a punch tool on a cutting mat",
    "scene-planchado-5": "Side-profile photo of a double-stitched flat-felled seam on denim and a narrow French seam on silk chiffon resting on a wool pressing mat with a pressing cloth",
    "cat-bordado-computarizado-y-personalizacion": "Three-quarter shot of a computerized home embroidery machine stitching a vibrant floral monogram inside a 4x4 embroidery hoop with glossy 40wt polyester thread cones",
    "scene-bordado-2": "Overhead flat-lay of three machine embroidery stabilizer rolls (tear-away, cut-away, clear water-soluble film) beside a 5x7 hoop and Schmetz Embroidery 75/11 needles",
    "scene-bordado-3": "Macro close-up of a plush white bath towel topped with clear water-soluble film while embroidering a crisp monogram letter, fine curved embroidery snips beside it",
    "scene-bordado-4": "Eye-level shot of a USB flash drive plugged into a computerized sewing-and-embroidery combo machine displaying a digital floral design on its color LCD touchscreen",
    "scene-bordado-5": "Close-up of duckbill applique scissors trimming excess cotton fabric close to a tack-down stitch inside an embroidery hoop on an oak table",
}

TOP_ARTICLE_SLUGS = [
    "brother-cs7000x-computarizada",
    "singer-heavy-duty-4423",
    "brother-xm2701-principiantes",
    "singer-heavy-duty-4452",
    "brother-st371hd-strong-and-tough",
    "janome-2212-mecanica",
    "janome-hd3000-heavy-duty",
    "singer-m1500-mecanica",
    "brother-gx37-computarizada",
    "juki-hzl-f300-exceed",
    "bernette-b35-suiza",
    "agujas-schmetz-universal-y-jeans-130-705h",
    "bobinas-brother-sa156-clase-15",
    "prensatelas-doble-arrastre-walking-foot-universal",
    "kit-32-prensatelas-universales-cana-baja-snap-on",
    "set-hilos-gutermann-sew-all-poliester",
    "tijeras-sastre-fiskars-8-pulgadas",
    "brother-cs7000x-vs-singer-heavy-duty-4423",
    "brother-xm2701-vs-brother-cs7000x",
    "singer-4423-vs-singer-4452-diferencias",
    "mejores-maquinas-de-coser-para-principiantes-amazon",
    "mejores-maquinas-de-coser-para-jeans-y-telas-gruesas",
    "mejores-maquinas-de-coser-para-cortinas-y-hogar",
    "mejores-agujas-para-maquina-de-coser-schmetz-singer",
]


def call(slug, prompt):
    data = json.dumps({"slug": slug, "prompt": prompt}).encode()
    req = urllib.request.Request(
        ENDPOINT,
        data=data,
        headers={"Content-Type": "application/json", "x-guiadecostura-token": TOKEN},
    )
    with urllib.request.urlopen(req, timeout=240) as r:
        res = json.loads(r.read())
    if not res.get("ok"):
        raise RuntimeError(res.get("error"))
    with urllib.request.urlopen(res["url"] + "?v=1", timeout=120) as r:
        return r.read()


def save_variants(slug, raw_bytes, outdir):
    outdir.mkdir(parents=True, exist_ok=True)
    im = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    w, h = im.size
    target = 16 / 9
    if w / h > target:
        nw = int(h * target)
        im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / target)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    # Límite estricto: <= 68 KB para la imagen 1200x675 (siempre < 100 KB como pidió el usuario)
    sizes = {"": 1200, "-800": 800, "-400": 400}
    limits = {"": 68_000, "-800": 42_000, "-400": 18_000}
    out = {}
    for suf, width in sizes.items():
        cur_w = width
        q = 78
        while True:
            r = im.resize((cur_w, round(cur_w * 9 / 16)), Image.LANCZOS)
            buf = io.BytesIO()
            r.save(buf, "WEBP", quality=q, method=6)
            if buf.tell() <= limits[suf]:
                break
            if q > 28:
                q -= 5
            elif cur_w > 640:
                cur_w = int(cur_w * 0.88)
            else:
                break
        p = outdir / f"{slug}{suf}.webp"
        p.write_bytes(buf.getvalue())
        out[suf] = buf.tell()
    return out


def job(slug, prompt, outdir):
    final = outdir / f"{slug}.webp"
    if final.exists() and final.stat().st_size <= 68_000:
        return slug, f"skip ({final.stat().st_size // 1024}KB)"
    rawp = RAW / f"{slug}.webp"
    if rawp.exists():
        b = rawp.read_bytes()
    else:
        last = None
        for _ in range(3):
            try:
                b = call(slug, prompt)
                break
            except Exception as e:
                last = e
        else:
            return slug, f"ERROR {last}"
        rawp.write_bytes(b)
    sizes = save_variants(slug, b, outdir)
    return slug, f"ok {sizes[''] // 1024}KB"


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "home"
    tasks = []
    if mode == "home":
        for s, p in HOME_PROMPTS.items():
            tasks.append((s, p, ROOT / "public/img/ambiente"))
        art_dir = ROOT / "src/content/articles"
        for slug in TOP_ARTICLE_SLUGS:
            f = art_dir / f"{slug}.json"
            if f.exists():
                a = json.loads(f.read_text())
                tasks.append((a["slug"], a["image"]["prompt"], ROOT / "public/img/articulos"))
    elif mode == "articles":
        for f in sorted((ROOT / "src/content/articles").glob("*.json")):
            a = json.loads(f.read_text())
            tasks.append((a["slug"], a["image"]["prompt"], ROOT / "public/img/articulos"))
    elif mode == "one":
        tasks.append((sys.argv[2], sys.argv[3], ROOT / "public/img/ambiente"))
    with cf.ThreadPoolExecutor(max_workers=10) as ex:
        for slug, status in ex.map(lambda t: job(*t), tasks):
            print(slug, status, flush=True)


if __name__ == "__main__":
    main()
