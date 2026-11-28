'use client'

import { useState, useEffect, useCallback } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CreatorCard } from '@/components/cards/creator-card'
import { createClient } from '@/lib/supabase/client'
import { InfluencerWithDetails } from '@/types/database'
import { MagnifyingGlass, Funnel, CircleNotch, BookmarkSimple, X } from '@phosphor-icons/react'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

const categories = ['All', 'Fashion', 'Tech', 'Lifestyle', 'Food', 'Travel', 'Fitness', 'Beauty', 'Gaming', 'Education']
const locations = ['All', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad']

export default function ExplorePage() {
  const [creators, setCreators] = useState<InfluencerWithDetails[]>([])
  const [loading, setLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    location: 'All',
    minFollowers: '',
    maxFollowers: '',
    minPrice: '',
    maxPrice: '',
    verified: false,
  })

  const fetchCreators = useCallback(async () => {
    setLoading(true)
    try {
      const supabase = createClient()
      let query = supabase
        .from('profiles')
        .select('*, influencer_details(*)')
        .eq('role', 'influencer')

      if (filters.category !== 'All') {
        query = query.eq('influencer_details.niche', filters.category)
      }

      if (filters.location !== 'All') {
        query = query.eq('city', filters.location)
      }

      if (filters.verified) {
        query = query.eq('influencer_details.verified', true)
      }

      const { data } = await query
      setCreators((data as InfluencerWithDetails[]) || [])
    } catch {
      setCreators([])
    } finally {
      setLoading(false)
    }
  }, [filters.category, filters.location, filters.verified])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const cat = new URLSearchParams(window.location.search).get('category')
      if (cat && categories.includes(cat)) {
        setFilters((prev) => ({ ...prev, category: cat }))
      }
    }
  }, [])

  useEffect(() => {
    fetchCreators()
  }, [fetchCreators])

  const filtered = creators.filter((c) => {
    const matchesSearch =
      c.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
      c.username?.toLowerCase().includes(filters.search.toLowerCase())

    const followers = c.influencer_details?.followers_count || 0
    const matchesFollowers =
      (!filters.minFollowers || followers >= parseInt(filters.minFollowers)) &&
      (!filters.maxFollowers || followers <= parseInt(filters.maxFollowers))

    return matchesSearch && matchesFollowers
  })

  const clearFilters = () => {
    setFilters({
      search: '',
      category: 'All',
      location: 'All',
      minFollowers: '',
      maxFollowers: '',
      minPrice: '',
      maxPrice: '',
      verified: false,
    })
  }

  const saveSearch = async () => {
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        toast.error('Please login to save searches')
        return
      }

      const name = prompt('Name this search:')
      if (!name) return

      const { error } = await supabase.from('saved_searches').insert({
        user_id: user.id,
        name,
        filters,
      })

      if (error) {
        toast.error('Failed to save search')
      } else {
        toast.success('Search saved!')
      }
    } catch {
      toast.error('Unable to save search')
    }
  }

  return (
    <div className="relative min-h-[calc(100vh-4.5rem)] bg-[#06050b] pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.16)_0%,transparent_70%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        {/* Header */}
        <div className="mb-8">
          <div className="pill-badge mb-3">
            <span className="violet-dot" />
            <span>Creator Directory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Explore Creators</h1>
          <p className="mt-1.5 text-sm sm:text-base text-zinc-400">
            Find vetted influencers across niches, locations, and audience tiers.
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <MagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" weight="bold" />
            <Input
              placeholder="Search creators by name or @handle..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="pl-10 h-11 rounded-xl bg-[#0e0b18] border-white/10 text-white placeholder:text-zinc-500 focus:border-violet-500"
            />
          </div>
          <div className="flex gap-2.5">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex-1 sm:flex-initial h-11 rounded-xl border-white/10 bg-[#0e0b18] text-zinc-200 hover:bg-violet-500/15 hover:border-violet-400/40"
            >
              <Funnel className="h-4 w-4 mr-2 text-violet-400" weight="bold" />
              Filters
            </Button>
            <Button
              variant="outline"
              onClick={saveSearch}
              aria-label="Save Search"
              className="h-11 rounded-xl border-white/10 bg-[#0e0b18] text-zinc-200 hover:bg-violet-500/15 hover:border-violet-400/40"
            >
              <BookmarkSimple className="h-4 w-4 text-violet-400" weight="bold" />
            </Button>
          </div>
        </div>

        {/* Quick Niche Pills */}
        <div className="mb-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => {
            const active = filters.category === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilters({ ...filters, category: cat })}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-b from-violet-500 to-violet-700 text-white shadow-[0_0_16px_rgba(124,58,237,0.45)]'
                    : 'border border-white/8 bg-[#0e0b18] text-zinc-400 hover:border-violet-400/30 hover:text-zinc-200'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="bento-card mb-6 rounded-2xl p-5 sm:p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-semibold text-white">Advanced Filters</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowFilters(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" weight="bold" />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-zinc-300">Category</Label>
                <Select value={filters.category} onValueChange={(v) => setFilters({ ...filters, category: v })}>
                  <SelectTrigger className="bg-[#12101d] border-white/10 text-white rounded-xl h-10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0e0b18] border-violet-500/20">
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat} className="text-zinc-200 focus:bg-violet-500/15">
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-zinc-300">Location</Label>
                <Select value={filters.location} onValueChange={(v) => setFilters({ ...filters, location: v })}>
                  <SelectTrigger className="bg-[#12101d] border-white/10 text-white rounded-xl h-10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0e0b18] border-violet-500/20">
                    {locations.map((loc) => (
                      <SelectItem key={loc} value={loc} className="text-zinc-200 focus:bg-violet-500/15">
                        {loc}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-zinc-300">Min Followers</Label>
                <Input
                  type="number"
                  placeholder="e.g., 10000"
                  value={filters.minFollowers}
                  onChange={(e) => setFilters({ ...filters, minFollowers: e.target.value })}
                  className="bg-[#12101d] border-white/10 text-white rounded-xl h-10"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-zinc-300">Max Followers</Label>
                <Input
                  type="number"
                  placeholder="e.g., 100000"
                  value={filters.maxFollowers}
                  onChange={(e) => setFilters({ ...filters, maxFollowers: e.target.value })}
                  className="bg-[#12101d] border-white/10 text-white rounded-xl h-10"
                />
              </div>
              <div className="flex items-end pb-1.5">
                <label className="flex items-center gap-2.5 cursor-pointer text-sm text-zinc-300">
                  <input
                    type="checkbox"
                    checked={filters.verified}
                    onChange={(e) => setFilters({ ...filters, verified: e.target.checked })}
                    className="h-4 w-4 rounded border-white/20 bg-[#12101d] accent-violet-600"
                  />
                  <span>Verified Creators Only</span>
                </label>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button onClick={fetchCreators} className="rounded-full bg-violet-600 hover:bg-violet-500 text-white px-5">
                Apply Filters
              </Button>
              <Button
                variant="outline"
                onClick={clearFilters}
                className="rounded-full border-white/10 text-zinc-300 hover:bg-white/5 px-5"
              >
                Clear All
              </Button>
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="mb-4 text-xs sm:text-sm text-zinc-400">
          {filtered.length} creator{filtered.length !== 1 ? 's' : ''} found
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <CircleNotch className="h-8 w-8 animate-spin text-violet-400" weight="bold" />
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((creator) => (
              <CreatorCard key={creator.id} creator={creator} />
            ))}
          </div>
        ) : (
          <div className="bento-card rounded-2xl text-center py-16 px-4">
            <p className="text-zinc-400 text-base mb-4">No creators match those filters yet.</p>
            <Button
              variant="outline"
              onClick={clearFilters}
              className="rounded-full border-white/12 text-zinc-200 hover:bg-white/5"
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
