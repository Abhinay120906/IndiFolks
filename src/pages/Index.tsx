import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle2, ChevronRight, Clock3, Heart, MapPin,
  Search, ShieldCheck, Star, Users, UserRound,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import MainLayout from "@/components/layout/MainLayout";
import { HERITAGE_PHOTOS, HERITAGE_BY_STATE } from "@/lib/heritagePhotography";

const heroImage = HERITAGE_PHOTOS.bihu.src;

const artForms = [
  { name: "Classical Dance", detail: "Kathak · Bharatanatyam · Odissi", image: HERITAGE_PHOTOS.bharatanatyam.src, alt: HERITAGE_PHOTOS.bharatanatyam.alt },
  { name: "Folk Dance", detail: "Bihu · Ghoomar · Garba", image: HERITAGE_PHOTOS.bihu.src, alt: HERITAGE_PHOTOS.bihu.alt },
  { name: "Folk Music", detail: "Baul · Sufi · Regional traditions", image: HERITAGE_PHOTOS.baul.src, alt: HERITAGE_PHOTOS.baul.alt },
  { name: "Instrumentalists", detail: "Tabla · Sitar · Flute", image: HERITAGE_PHOTOS.tabla.src, alt: HERITAGE_PHOTOS.tabla.alt },
  { name: "Theatre & Puppetry", detail: "Kathputli · Kathakali", image: HERITAGE_PHOTOS.puppets.src, alt: HERITAGE_PHOTOS.puppets.alt },
  { name: "Traditional Arts", detail: "Pottery · Handcrafted traditions", image: HERITAGE_PHOTOS.pottery.src, alt: HERITAGE_PHOTOS.pottery.alt },
];


const states = [
  ["Rajasthan", "Folk dance, puppetry & music", HERITAGE_BY_STATE.Rajasthan.src],
  ["Kerala", "Kathakali and ritual performance traditions", HERITAGE_BY_STATE.Kerala.src],
  ["West Bengal", "Baul music and folk traditions", HERITAGE_BY_STATE["West Bengal"].src],
  ["Tamil Nadu", "Bharatanatyam and classical arts", HERITAGE_BY_STATE["Tamil Nadu"].src],
];

const steps = [
  ["01", "Tell us what you need", "Choose an art form, location, event date and audience."],
  ["02", "Compare artists", "Explore verified profiles, portfolios, reviews and starting prices."],
  ["03", "Send a booking request", "Share your event details and connect directly with the artist."],
];

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [artistCount, setArtistCount] = useState(0);
  const [featuredArtists,setFeaturedArtists] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/stats`)
      .then((r) => r.json())
      .then((r) => { if(r?.success && typeof r?.data?.totalArtists === "number") setArtistCount(r.data.totalArtists); })
      .catch(() => undefined);
    fetch(`${import.meta.env.VITE_API_URL}/api/artists?limit=4`)
      .then(r=>r.ok?r.json():[])
      .then(artists=>{if(Array.isArray(artists))setFeaturedArtists(artists);})
      .catch(()=>setFeaturedArtists([]));
  }, []);

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(query.trim() ? `/artists?search=${encodeURIComponent(query.trim())}` : "/artists");
  };

  const stats = useMemo(() => [
    [String(artistCount), "Approved artist profiles"],
    ["36", "States and territories"],
    ["6", "Art categories"],
    ["Demo", "Safe test payments"],
  ], [artistCount]);

  return (
    <MainLayout>
      <main className="if-home">
        {user?.role === "artist" && <div className="border-b border-orange-200 bg-orange-50 py-3">
          <div className="if-container flex flex-wrap items-center justify-between gap-3 text-sm text-[#743a20]">
            <span><strong>Welcome back, {user.name}.</strong> Discover other performers and book artists for your own events.</span>
            <div className="flex flex-wrap gap-3">
              <Link to="/artist/dashboard" className="font-semibold underline underline-offset-4">Manage my artist dashboard</Link>
              <Link to="/bookings" className="font-semibold underline underline-offset-4">My outgoing bookings</Link>
            </div>
          </div>
        </div>}
        <section className="if-hero">
          <img src={heroImage} alt="Indian folk performance" className="if-hero-image" />
          <div className="if-hero-overlay" />
          <div className="if-hero-grain" />
          <div className="if-container if-hero-inner">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }} className="if-hero-copy">
              <div className="if-eyebrow if-eyebrow-light">Folk and classical artists across India</div>
              <h1>Find artists for your next <em>celebration.</em></h1>
              <p>Browse folk performers, classical musicians, dancers and traditional artists for weddings, festivals and cultural programmes.</p>
              <form onSubmit={submitSearch} className="if-search">
                <Search size={20} />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search artists, art forms or states" aria-label="Search artists" />
                <button type="submit">Explore artists <ArrowRight size={17} /></button>
              </form>
              <div className="if-popular"><span>Popular:</span><Link to="/artists?artForm=Kathak">Kathak</Link><Link to="/artists?artForm=Bharatanatyam">Bharatanatyam</Link><Link to="/states/rajasthan">Rajasthan</Link></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: .15 }} className="if-hero-note">
              <div className="if-note-icon"><Verified size={19} /></div>
              <div><strong>Artist profiles in one place</strong><span>Compare the artist’s art form, location, portfolio and booking details before sending a request.</span></div>
            </motion.div>
          </div>
          <div className="if-hero-bottom"><div className="if-container if-trust-row"><span><ShieldCheck size={17}/> Admin-approved listings</span><span><CheckCircle2 size={17}/> Prices shown on profiles</span><span><Users size={17}/> Booking requests</span><span><Clock3 size={17}/> Date availability</span></div></div>
        </section>

        <section className="if-section if-stat-section">
          <div className="if-container if-stat-grid">{stats.map(([value, label]) => <div className="if-stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        </section>

        <section className="if-section">
          <div className="if-container">
            <div className="if-section-head"><div><div className="if-eyebrow">Find your sound & story</div><h2>Explore by art form</h2></div><Link className="if-text-link" to="/artists">View all artists <ArrowRight size={17}/></Link></div>
            <div className="if-art-grid">{artForms.map((item, i) => <Link to={`/artists?artForm=${encodeURIComponent(item.name)}`} className="if-art-card" key={item.name}><img src={item.image} alt={item.alt}/><div className="if-art-shade"/><div className="if-art-copy"><span>0{i+1}</span><h3>{item.name}</h3><p>{item.detail}</p></div></Link>)}</div>
          </div>
        </section>

        <section className="if-section if-soft-section">
          <div className="if-container">
            <div className="if-section-head"><div><div className="if-eyebrow">From the artist directory</div><h2>Artists on IndiFolks</h2><p className="if-section-sub">Browse approved profiles and open each one to see its details and availability.</p></div><Link className="if-text-link" to="/artists">Browse all <ArrowRight size={17}/></Link></div>
            <div className="if-artist-grid">
              {featuredArtists.length ? featuredArtists.map(artist=><article className="if-artist-card" key={artist._id}>
                <div className="if-artist-image">
                  {artist.profileImage || artist.gallery?.[0]?.url ? (
                    <img src={artist.profileImage || artist.gallery?.[0]?.url} loading="lazy" alt={`Profile photograph of ${artist.name}`} />
                  ) : (
                    <div className="if-artist-no-photo" role="img" aria-label={`No profile photograph uploaded by ${artist.name}`}>
                      <UserRound size={42} strokeWidth={1.2}/><span>Photo not provided</span>
                    </div>
                  )}
                  <span className="if-verified"><ShieldCheck size={14}/> Approved profile</span>
                </div>
                <div className="if-artist-body">
                  <div className="if-artist-top">
                    <div><h3>{artist.name}</h3><p>{artist.artForm || artist.specialty || "Traditional artist"}</p></div>
                    <span className="if-rating"><Star size={14} fill="currentColor"/> {artist.reviewsCount ? artist.rating : "New"}</span>
                  </div>
                  <div className="if-location"><MapPin size={15}/> {artist.state || "Location not listed"}</div>
                  <div className="if-artist-bottom">
                    <span>From <strong>₹{Number(artist.price||0).toLocaleString("en-IN")}</strong></span>
                    <Link to={`/artists/${artist._id}`}>View profile <ChevronRight size={15}/></Link>
                  </div>
                </div>
              </article>) : <div className="col-span-full rounded-xl border border-dashed border-primary/30 bg-card p-8 text-center">
                <p className="text-lg font-semibold">Our artist directory is growing</p>
                <p className="mt-2 text-sm text-muted-foreground">Approved artist profiles will appear here automatically.</p>
                <Link to="/register?role=artist" className="mt-4 inline-flex text-sm font-semibold text-primary">Register as an artist <ArrowRight size={15} className="ml-2"/></Link>
              </div>}
            </div>
          </div>
        </section>

        <section className="if-section">
          <div className="if-container">
            <div className="if-section-head"><div><div className="if-eyebrow">Regional traditions</div><h2>Explore artists by state</h2></div><Link className="if-text-link" to="/states">Explore all states <ArrowRight size={17}/></Link></div>
            <div className="if-state-grid">{states.map(([name, detail, image]) => <Link className="if-state-card" to={`/states/${name.toLowerCase().replaceAll(" ", "-")}`} key={name}><img src={image} alt={name}/><div><span>Explore</span><h3>{name}</h3><p>{detail}</p></div><ArrowRight className="if-state-arrow" size={19}/></Link>)}</div>
          </div>
        </section>

        <section className="if-process">
          <div className="if-container">
            <div className="if-section-head if-process-head"><div><div className="if-eyebrow if-eyebrow-light">How bookings work</div><h2>From search to booking request.</h2></div><p>Choose a tradition, compare artist profiles and send a request for your event date.</p></div>
            <div className="if-steps">{steps.map(([number, title, text]) => <div className="if-step" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
          </div>
        </section>

        <section className="if-cta">
          <div className="if-container if-cta-box"><div><div className="if-eyebrow">For artists and performers</div><h2>List your work on IndiFolks.</h2><p>{user?.role === "artist" ? "Update your profile and manage booking requests from your dashboard." : "Create a profile with your art form, location, portfolio and performance details."}</p></div><Link className="if-primary-button" to={user?.role === "artist" ? "/artist/dashboard" : "/register?role=artist"}>{user?.role === "artist" ? "My Artist Dashboard" : "Join IndiFolks"} <ArrowRight size={17}/></Link></div>
        </section>
      </main>
    </MainLayout>
  );
};

export default Index;
