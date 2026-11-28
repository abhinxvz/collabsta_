'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Sidebar } from '@/components/layout/sidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { ShoppingBag, Heart, CheckCircle, Clock, Loader2, Wallet, Users } from 'lucide-react'
import { Order, Profile } from '@/types/database'
import { OrdersTab } from '@/components/dashboard/orders-tab'
import { SavedCreatorsTab } from '@/components/dashboard/saved-creators-tab'
import { BrandSettingsTab } from '@/components/dashboard/brand-settings-tab'
import { ExploreTab } from '@/components/dashboard/explore-tab'
import { AIMatch } from '@/components/ai/ai-match'
import Link from 'next/link'

export default function BrandDashboard() {
  const [, setProfile] = useState<Profile | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [stats, setStats] = useState({ total: 0, active: 0, completed: 0, saved: 0, spent: 0 })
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
        .select('*, service:services(*), influencer:profiles!orders_influencer_id_fkey(*)')
        .eq('brand_id', user.id)
        .order('created_at', { ascending: false })
      setOrders(ordersData || [])

      const { count: savedCount } = await supabase
        .from('saved_creators')
        .select('*', { count: 'exact', head: true })
        .eq('brand_id', user.id)

      const completedOrders = ordersData?.filter((o) => o.status === 'completed') || []
      const totalSpent = ordersData?.reduce((sum, o) => sum + o.amount, 0) || 0

      setStats({
        total: ordersData?.length || 0,
        active: ordersData?.filter((o) => ['paid', 'in_progress'].includes(o.status)).length || 0,
        completed: completedOrders.length,
        saved: savedCount || 0,
        spent: totalSpent,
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

  const activeOrders = orders.filter((o) => ['paid', 'in_progress', 'delivered'].includes(o.status))

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4.5rem)]">
      <Sidebar role="brand" />
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-7">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-1">Welcome back!</h1>
            <p className="text-sm text-zinc-400">Manage your influencer campaigns and creator bookings</p>
          </div>
          <div className="flex flex-wrap gap-2.5 w-full sm:w-auto">
            <AIMatch />
            <Link href="/explore" className="flex-1 sm:flex-initial">
              <Button
                variant="outline"
                className="w-full sm:w-auto rounded-full border-white/12 bg-[#0e0b18] text-zinc-200 hover:bg-violet-500/15 hover:border-violet-400/40"
              >
                <Users className="mr-2 h-4 w-4 text-violet-400" /> Browse All
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 mb-8">
          <Card className="bento-card rounded-2xl">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-violet-500/15 shrink-0">
                  <ShoppingBag className="h-5 w-5 text-violet-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400 truncate">Total Orders</p>
                  <p className="text-lg sm:text-xl font-bold text-white">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bento-card rounded-2xl">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/15 shrink-0">
                  <Clock className="h-5 w-5 text-amber-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400 truncate">Active Orders</p>
                  <p className="text-lg sm:text-xl font-bold text-white">{stats.active}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bento-card rounded-2xl">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/15 shrink-0">
                  <CheckCircle className="h-5 w-5 text-emerald-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400 truncate">Completed</p>
                  <p className="text-lg sm:text-xl font-bold text-white">{stats.completed}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bento-card rounded-2xl">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-pink-500/15 shrink-0">
                  <Heart className="h-5 w-5 text-pink-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400 truncate">Saved Creators</p>
                  <p className="text-lg sm:text-xl font-bold text-white">{stats.saved}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bento-card rounded-2xl col-span-2 sm:col-span-1">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/15 shrink-0">
                  <Wallet className="h-5 w-5 text-blue-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400 truncate">Total Spent</p>
                  <p className="text-lg sm:text-xl font-bold text-white">₹{stats.spent.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Orders Quick View */}
        {activeOrders.length > 0 && (
          <Card className="bento-card rounded-2xl mb-8">
            <CardHeader className="pb-3">
              <CardTitle className="text-white text-lg">Active Campaigns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activeOrders.slice(0, 3).map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-white/6 bg-[#12101d]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-200 font-medium shrink-0">
                        {order.influencer?.name?.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-white font-medium truncate">{order.service?.title}</p>
                        <p className="text-xs text-zinc-400 truncate">by {order.influencer?.name}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-violet-300 font-medium">₹{order.amount}</p>
                      <p
                        className={`text-xs ${
                          order.status === 'delivered'
                            ? 'text-emerald-400'
                            : order.status === 'in_progress'
                            ? 'text-amber-400'
                            : 'text-blue-400'
                        }`}
                      >
                        {order.status === 'delivered' ? 'Ready for review' : order.status.replace('_', ' ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tabs */}
        <Tabs defaultValue="explore" className="space-y-4">
          <TabsList className="w-full sm:w-auto justify-start overflow-x-auto no-scrollbar bg-[#0e0b18] border border-white/10 rounded-xl p-1">
            <TabsTrigger
              value="explore"
              className="flex-none sm:flex-1 shrink-0 rounded-lg px-3 data-[state=active]:bg-violet-600/25 data-[state=active]:text-violet-200"
            >
              Explore Creators
            </TabsTrigger>
            <TabsTrigger
              value="orders"
              className="flex-none sm:flex-1 shrink-0 rounded-lg px-3 data-[state=active]:bg-violet-600/25 data-[state=active]:text-violet-200"
            >
              My Orders
            </TabsTrigger>
            <TabsTrigger
              value="saved"
              className="flex-none sm:flex-1 shrink-0 rounded-lg px-3 data-[state=active]:bg-violet-600/25 data-[state=active]:text-violet-200"
            >
              Saved Creators
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="flex-none sm:flex-1 shrink-0 rounded-lg px-3 data-[state=active]:bg-violet-600/25 data-[state=active]:text-violet-200"
            >
              Settings
            </TabsTrigger>
          </TabsList>
          <TabsContent value="explore">
            <ExploreTab />
          </TabsContent>
          <TabsContent value="orders">
            <OrdersTab orders={orders} role="brand" onUpdate={loadData} />
          </TabsContent>
          <TabsContent value="saved">
            <SavedCreatorsTab />
          </TabsContent>
          <TabsContent value="settings">
            <BrandSettingsTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
