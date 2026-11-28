import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Star, MapPin, CheckCircle } from 'lucide-react'
import { InfluencerWithDetails } from '@/types/database'

interface CreatorCardProps {
  creator: InfluencerWithDetails
}

export function CreatorCard({ creator }: CreatorCardProps) {
  const details = creator.influencer_details

  return (
    <Link href={`/${creator.username}`} className="block h-full">
      <Card className="bento-card h-full rounded-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
        <CardContent className="p-6 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-start gap-4">
              <Avatar className="h-14 w-14 border-2 border-white/10 group-hover:border-violet-400/60 transition-colors shrink-0">
                <AvatarImage src={creator.avatar_url || ''} alt={creator.name} />
                <AvatarFallback className="bg-violet-500/20 text-violet-200 text-lg font-semibold">
                  {creator.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-semibold text-white truncate">{creator.name}</h3>
                  {details?.verified && (
                    <CheckCircle className="h-4 w-4 text-violet-400 fill-violet-400/20 shrink-0" />
                  )}
                </div>
                <p className="text-xs text-zinc-400 truncate">@{creator.username}</p>
                {details?.niche && (
                  <Badge className="mt-2 rounded-full bg-violet-500/15 text-violet-200 border border-violet-400/25 hover:bg-violet-500/25 text-[11px] font-medium">
                    {details.niche}
                  </Badge>
                )}
              </div>
            </div>

            {creator.bio && (
              <p className="text-sm text-zinc-400 mt-4 line-clamp-2 leading-relaxed">{creator.bio}</p>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 mt-5 pt-4 border-t border-white/8 text-xs">
            {(creator.city || creator.country) ? (
              <div className="flex items-center gap-1 text-zinc-400 truncate">
                <MapPin className="h-3.5 w-3.5 text-violet-400 shrink-0" />
                <span className="truncate">{[creator.city, creator.country].filter(Boolean).join(', ')}</span>
              </div>
            ) : (
              <span className="text-zinc-500">Collabsta Creator</span>
            )}
            {details?.rating_avg ? (
              <div className="flex items-center gap-1 text-amber-400 shrink-0 font-medium">
                <Star className="h-3.5 w-3.5 fill-current" />
                {details.rating_avg.toFixed(1)} ({details.rating_count})
              </div>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
