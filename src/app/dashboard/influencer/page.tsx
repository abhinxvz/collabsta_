'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Sidebar } from '@/components/layout/sidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Eye, ShoppingBag, DollarSign, Heart, Loader2, TrendingUp, ExternalLink } from 'lucide-react'
import { Profile, Order } from '@/types/database'
import { ServicesTab } from '@/components/dashboard/services-tab'
import { PortfolioTab } from '@/components/dashboard/portfolio-tab'
import { OrdersTab } from '@/components/dashboard/orders-tab'
import { SettingsTab } from '@/components/dashboard/settings-tab'
import Link from 'next/link'

export default function InfluencerDashboard() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [stats, setStats] = useState({ views: 0, orders: 0, earnings: 0, pending: 0, savedBy: 0 })
  const [loading, setLoading] = useState(true)

  const loadData = useCallback(async () => {
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        setLoading(false)
        return
      }

      const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      setProfile(profileData)

      const { data: ordersData } = await supabase
        .from('orders')
        .select('*, service:services(*), brand:profiles!orders_brand_id_fkey(*)')
        .eq('influencer_id', user.id)
        .order('created_at', { ascending: false })
      setOrders(ordersData || [])

      const { count: savedCount } = await supabase
        .from('saved_creators')
        .select('*', { count: 'exact', head: true })
        .eq('influencer_id', user.id)

      const completedOrders = ordersData?.filter((o) => o.status === 'completed') || []
      const pendingOrders = ordersData?.filter((o) => ['paid', 'in_progress'].includes(o.status)) || []

      setStats({
        views: profileData?.profile_views || 0,
        orders: ordersData?.length || 0,
        earnings: completedOrders.reduce((sum, o) => sum + o.influencer_earning, 0),
        pending: pendingOrders.length,
        savedBy: savedCount || 0,
      })
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-4.5rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
      </div>
    )
  }

  const recentOrders = orders.slice(0, 3)

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4.5rem)]">
      <Sidebar role="influencer" />
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-7">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-1">
              Welcome back, {profile?.name?.split(' ')[0] || 'Creator'}!
            </h1>
            <p className="text-sm text-zinc-400">Here&apos;s what&apos;s happening with your storefront</p>
          </div>
          {profile?.username && (
            <Link href={`/${profile.username}`} target="_blank" className="w-full sm:w-auto self-start">
              <Button
                variant="outline"
                className="w-full sm:w-auto rounded-full border-white/12 bg-[#0e0b18] text-zinc-200 hover:bg-violet-500/15 hover:border-violet-400/40"
              >
                View Public Storefront <ExternalLink className="ml-2 h-4 w-4 text-violet-400" />
              </Button>
            </Link>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 mb-8">
          <Card className="bento-card rounded-2xl">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-violet-500/15 shrink-0">
                  <Eye className="h-5 w-5 text-violet-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400 truncate">Profile Views</p>
                  <p className="text-lg sm:text-xl font-bold text-white">{stats.views}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bento-card rounded-2xl">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/15 shrink-0">
                  <ShoppingBag className="h-5 w-5 text-blue-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400 truncate">Total Orders</p>
                  <p className="text-lg sm:text-xl font-bold text-white">{stats.orders}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bento-card rounded-2xl">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/15 shrink-0">
                  <DollarSign className="h-5 w-5 text-emerald-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400 truncate">Total Earnings</p>
                  <p className="text-lg sm:text-xl font-bold text-white">₹{stats.earnings.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bento-card rounded-2xl">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/15 shrink-0">
                  <TrendingUp className="h-5 w-5 text-amber-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400 truncate">Pending Work</p>
                  <p className="text-lg sm:text-xl font-bold text-white">{stats.pending}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bento-card rounded-2xl col-span-2 sm:col-span-1">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-pink-500/15 shrink-0">
                  <Heart className="h-5 w-5 text-pink-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400 truncate">Saved by Brands</p>
                  <p className="text-lg sm:text-xl font-bold text-white">{stats.savedBy}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Orders Quick View */}
        {recentOrders.length > 0 && (
          <Card className="bento-card rounded-2xl mb-8">
            <CardHeader className="pb-3">
              <CardTitle className="text-white text-lg">Recent Client Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-white/6 bg-[#12101d]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-200 font-medium shrink-0">
                        {order.brand?.name?.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-white font-medium truncate">{order.service?.title}</p>
                        <p className="text-xs text-zinc-400 truncate">from {order.brand?.name}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-emerald-400 font-medium">₹{order.influencer_earning}</p>
                      <p
                        className={`text-xs ${
                          order.status === 'completed'
                            ? 'text-emerald-400'
                            : order.status === 'in_progress'
                            ? 'text-amber-400'
                            : 'text-blue-400'
                        }`}
                      >
                        {order.status.replace('_', ' ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tabs */}
        <Tabs defaultValue="services" className="space-y-4">
          <TabsList className="w-full sm:w-auto justify-start overflow-x-auto no-scrollbar bg-[#0e0b18] border border-white/10 rounded-xl p-1">
            <TabsTrigger
              value="services"
              className="flex-none sm:flex-1 shrink-0 rounded-lg px-3 data-[state=active]:bg-violet-600/25 data-[state=active]:text-violet-200"
            >
              Services
            </TabsTrigger>
            <TabsTrigger
              value="portfolio"
              className="flex-none sm:flex-1 shrink-0 rounded-lg px-3 data-[state=active]:bg-violet-600/25 data-[state=active]:text-violet-200"
            >
              Portfolio
            </TabsTrigger>
            <TabsTrigger
              value="orders"
              className="flex-none sm:flex-1 shrink-0 rounded-lg px-3 data-[state=active]:bg-violet-600/25 data-[state=active]:text-violet-200"
            >
              All Orders
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="flex-none sm:flex-1 shrink-0 rounded-lg px-3 data-[state=active]:bg-violet-600/25 data-[state=active]:text-violet-200"
            >
              Settings
            </TabsTrigger>
          </TabsList>
          <TabsContent value="services">
            <ServicesTab />
          </TabsContent>
          <TabsContent value="portfolio">
            <PortfolioTab />
          </TabsContent>
          <TabsContent value="orders">
            <OrdersTab orders={orders} role="influencer" onUpdate={loadData} />
          </TabsContent>
          <TabsContent value="settings">
            <SettingsTab profile={profile} onUpdate={loadData} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
