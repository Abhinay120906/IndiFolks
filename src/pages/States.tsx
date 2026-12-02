import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, Filter, ArrowRight, Loader2, ImageOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import MainLayout from "@/components/layout/MainLayout";
import { statePhotoFor } from "@/lib/statePhotography";

const regions = ["All", "North", "South", "East", "West", "Central", "Northeast", "Islands", "Other"];

const States = () => {
  const [states, setStates] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");

  useEffect(() => {
    const fetchStates = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/states`);
        const data = await response.json();
        setStates(data);
      } catch (error) {
        console.error("Error fetching states:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStates();
  }, []);

  const filteredStates = states.filter((state) => {
    const matchesSearch = state.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === "All" || state.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cream via-background to-muted py-12 md:py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1 className="mb-4 font-display text-4xl font-bold text-foreground md:text-5xl">
              Explore Artists by <span className="text-gradient-saffron">State</span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">
              Discover the rich cultural heritage of India through its diverse states.
              Each state has unique folk traditions and classical art forms.
            </p>

            {/* Search Bar */}
            <div className="mx-auto max-w-xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search states..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-12 border-border bg-card pl-12 text-base shadow-warm focus-visible:ring-primary"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter & Grid Section */}
      <section className="py-12 md:py-16">
        <div className="container">
          {/* Region Filters */}
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
            {regions.map((region) => (
              <Button
                key={region}
                variant={selectedRegion === region ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedRegion(region)}
                className={
                  selectedRegion === region
                    ? "bg-gradient-saffron"
                    : "border-border hover:border-primary hover:bg-primary/5"
                }
              >
                {region}
              </Button>
            ))}
          </div>

          {/* Results Count */}
          <p className="mb-6 text-sm text-muted-foreground">
            Showing {filteredStates.length} of {states.length} locations (states, territories and other regions)
          </p>

          {/* States Grid */}
          {isLoading ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredStates.map((state, index) => {
                const photo = statePhotoFor(state.name);

                return (
                  <motion.div
                    key={state.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.025, 0.3) }}
                    className="h-full"
                  >
                    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-warm">
                      <Link to={`/states/${state.id}`} className="block flex-1">
                        {/* State photograph */}
                        <div className="relative h-44 overflow-hidden bg-muted">
                          <div className="absolute inset-0 flex items-center justify-center text-6xl text-muted-foreground/25">
                            {state.icon || <ImageOff className="h-10 w-10" />}
                          </div>
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            decoding="async"
                            onError={(event) => {
                              event.currentTarget.style.display = "none";
                            }}
                            className="relative z-[1] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-x-0 bottom-0 z-[2] h-16 bg-gradient-to-t from-black/25 to-transparent" />
                          <span className="absolute left-3 top-3 z-[3] rounded-full border border-white/60 bg-white/95 px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
                            {state.region}
                          </span>
                        </div>

                        {/* State information */}
                        <div className="p-4">
                          <div className="mb-2 flex items-start justify-between gap-3">
                            <h3 className="font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                              {state.name}
                            </h3>
                            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                          </div>

                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                            <span>
                              <strong className="font-semibold text-foreground">{state.artForms}</strong> Art Forms
                            </span>
                            <span aria-hidden="true">•</span>
                            <span>
                              <strong className="font-semibold text-foreground">{state.artists}</strong> Artists
                            </span>
                          </div>

                          <p className="mt-3 text-sm font-medium text-primary">
                            Explore artists and traditions
                          </p>
                        </div>
                      </Link>

                      {/* Photo attribution links to the original file and licence */}
                      <div className="border-t border-border/80 bg-muted/20 px-4 py-2">
                        <a
                          href={photo.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] text-muted-foreground transition-colors hover:text-primary"
                          aria-label={`Photo by ${photo.credit}; open image source and licence`}
                        >
                          Photo: {photo.credit} · View source & licence
                        </a>
                      </div>
                    </article>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* No Results */}
          {!isLoading && filteredStates.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-lg text-muted-foreground">No states found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
};

export default States;
