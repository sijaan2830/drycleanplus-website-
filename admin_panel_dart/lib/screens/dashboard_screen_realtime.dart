import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:google_fonts/google_fonts.dart';
import '../providers/firebase_admin_service.dart';
import '../providers/firebase_auth_provider.dart';
import '../widgets/responsive.dart';
import '../widgets/dc_plus_logo_badge.dart';
import 'admin_navigation_wrapper.dart';

// ─── Design Tokens ────────────────────────────────────────────────────────────

class _P {
  static const Color canvas       = Color(0xFFF8FAFC);
  static const Color card         = Color(0xFFFFFFFF);
  static const Color forestDark   = Color(0xFF071F14);
  static const Color forestLight  = Color(0xFF10B981);
  static const Color azure        = Color(0xFF1C61E4);
  static const Color azureSoft    = Color(0xFFEFF6FF);
  static const Color emerald      = Color(0xFF059669);
  static const Color emeraldSoft  = Color(0xFFECFDF5);
  static const Color violet       = Color(0xFF7C3AED);
  static const Color violetSoft   = Color(0xFFF5F3FF);
  static const Color amber        = Color(0xFFD97706);
  static const Color amberSoft    = Color(0xFFFFFBEB);
  static const Color rose         = Color(0xFFDC2626);
  static const Color roseSoft     = Color(0xFFFEF2F2);
  static const Color teal         = Color(0xFF0D9488);
  static const Color tealSoft     = Color(0xFFF0FDFA);
  static const Color border       = Color(0xFFE2E8F0);
  static const Color borderSoft   = Color(0xFFF1F5F9);
  static const Color textPrimary  = Color(0xFF0F172A);
  static const Color textSub      = Color(0xFF475569);
  static const Color textMuted    = Color(0xFF94A3B8);
}

class _T {
  static TextStyle heading(double sz, {FontWeight w = FontWeight.w800, Color c = _P.textPrimary}) =>
      GoogleFonts.outfit(fontSize: sz, fontWeight: w, color: c, letterSpacing: -0.3);

  static TextStyle body(double sz, {FontWeight w = FontWeight.w400, Color c = _P.textSub}) =>
      GoogleFonts.inter(fontSize: sz, fontWeight: w, color: c);

  static TextStyle label(double sz, {FontWeight w = FontWeight.w600, Color c = _P.textSub}) =>
      GoogleFonts.inter(fontSize: sz, fontWeight: w, color: c, letterSpacing: 0.1);
}

// ─── Status Helpers ───────────────────────────────────────────────────────────

Color _statusColor(String? status) {
  switch (status) {
    case 'pending':
    case 'confirmed':         return _P.amber;
    case 'processing':
    case 'in_progress':       return _P.azure;
    case 'ready':
    case 'out_for_delivery':   return _P.teal;
    case 'delivered':
    case 'completed':         return _P.emerald;
    case 'cancelled':         return _P.rose;
    default:                  return _P.textMuted;
  }
}

String _statusLabel(String? status) {
  switch (status) {
    case 'pending':
    case 'confirmed':         return 'Placed';
    case 'processing':        return 'In Facility';
    case 'in_progress':       return 'Eco Washing';
    case 'ready':
    case 'out_for_delivery':   return 'Van Dispatch';
    case 'delivered':
    case 'completed':         return 'Delivered';
    case 'cancelled':         return 'Cancelled';
    default:                  return status ?? 'Unknown';
  }
}

IconData _statusIcon(String? status) {
  switch (status) {
    case 'pending':
    case 'confirmed':         return Icons.schedule_rounded;
    case 'processing':
    case 'in_progress':       return Icons.local_laundry_service_rounded;
    case 'ready':
    case 'out_for_delivery':   return Icons.local_shipping_rounded;
    case 'delivered':
    case 'completed':         return Icons.check_circle_rounded;
    case 'cancelled':         return Icons.cancel_rounded;
    default:                  return Icons.receipt_long_rounded;
  }
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

class DashboardScreenRealtime extends StatefulWidget {
  const DashboardScreenRealtime({super.key});

  @override
  State<DashboardScreenRealtime> createState() => _DashboardScreenRealtimeState();
}

class _DashboardScreenRealtimeState extends State<DashboardScreenRealtime>
    with SingleTickerProviderStateMixin {
  late AnimationController _fadeCtrl;
  late Animation<double> _fade;
  String _selectedFilter = 'all';

  @override
  void initState() {
    super.initState();
    _fadeCtrl = AnimationController(vsync: this, duration: const Duration(milliseconds: 400));
    _fade = CurvedAnimation(parent: _fadeCtrl, curve: Curves.easeOut);
    _fadeCtrl.forward();
  }

  @override
  void dispose() {
    _fadeCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final bool isMobile = Responsive.isMobile(context);

    return Scaffold(
      backgroundColor: _P.canvas,
      body: FadeTransition(
        opacity: _fade,
        child: SingleChildScrollView(
          padding: EdgeInsets.fromLTRB(
            isMobile ? 16 : 28,
            isMobile ? 16 : 28,
            isMobile ? 16 : 28,
            48,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // 1. Hero Operations Command Header
              _buildCommandHero(isMobile),
              const SizedBox(height: 24),

              // 2. Primary 4 KPI Metrics Grid
              _buildKpiMetrics(isMobile),
              const SizedBox(height: 24),

              // 3. Live Fleet & Laundry Pipeline Stepper
              _buildOrderPipeline(isMobile),
              const SizedBox(height: 24),

              // 4. Split Mid Section: Weekly Volume Chart + Quick Actions
              _buildMidSection(isMobile),
              const SizedBox(height: 24),

              // 5. Live Recent Orders Table with Quick Actions
              _buildRecentOrdersCard(isMobile),
            ],
          ),
        ),
      ),
    );
  }

  // ─── 1. HERO OPERATIONS COMMAND HEADER ────────────────────────────────────

  Widget _buildCommandHero(bool isMobile) {
    return Container(
      width: double.infinity,
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            Color(0xFF071F14), // Signature Dark Forest Green
            Color(0xFF0C2C1D),
            Color(0xFF071911),
          ],
        ),
        borderRadius: BorderRadius.circular(24),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF071F14).withValues(alpha: 0.25),
            blurRadius: 20,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: Stack(
        children: [
          // Background soft ambient glows
          Positioned(
            top: -40,
            right: 80,
            child: Container(
              width: 220,
              height: 220,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: const Color(0xFF10B981).withValues(alpha: 0.12),
              ),
            ),
          ),
          Positioned(
            bottom: -60,
            right: -20,
            child: Container(
              width: 260,
              height: 260,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: const Color(0xFF1C61E4).withValues(alpha: 0.15),
              ),
            ),
          ),

          Padding(
            padding: EdgeInsets.all(isMobile ? 20 : 28),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Top Status Ticker Row
                Wrap(
                  spacing: 10,
                  runSpacing: 8,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    _LivePill(
                      color: const Color(0xFF10B981),
                      text: 'LIVE OPERATIONS • LONDON GMT',
                    ),
                    _PillTag(
                      icon: Icons.bolt_rounded,
                      text: 'Firestore Realtime Active',
                      color: const Color(0xFF60A5FA),
                    ),
                    _PillTag(
                      icon: Icons.electric_car_rounded,
                      text: 'Eco Fleet Dispatched',
                      color: const Color(0xFF34D399),
                    ),
                  ],
                ),
                const SizedBox(height: 16),

                // Main Greeting & Title
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const DCPlusLogoBadge(size: 46),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Consumer<FirebaseAuthProvider>(
                            builder: (_, auth, _) {
                              final email = auth.user?.email ?? 'Operations Staff';
                              return Text(
                                'Command Center • $email',
                                style: GoogleFonts.inter(
                                  fontSize: 12,
                                  fontWeight: FontWeight.w600,
                                  color: const Color(0xFF94A3B8),
                                  letterSpacing: 0.5,
                                ),
                              );
                            },
                          ),
                          const SizedBox(height: 4),
                          Text(
                            'DrycleanPlus Operations Control',
                            style: GoogleFonts.outfit(
                              fontSize: isMobile ? 20 : 26,
                              fontWeight: FontWeight.w800,
                              color: Colors.white,
                              letterSpacing: -0.5,
                            ),
                          ),
                          const SizedBox(height: 6),
                          Text(
                            'Real-time monitoring of doorstep collections, wash facility loads, and driver dispatches.',
                            style: GoogleFonts.inter(
                              fontSize: isMobile ? 12.5 : 13.5,
                              color: const Color(0xFFCBD5E1),
                              height: 1.4,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),

                const SizedBox(height: 20),
                Divider(color: Colors.white.withValues(alpha: 0.12), height: 1),
                const SizedBox(height: 16),

                // Action Shortcuts
                Wrap(
                  spacing: 12,
                  runSpacing: 10,
                  children: [
                    _HeroActionButton(
                      icon: Icons.campaign_rounded,
                      label: 'Publish Customer Notice',
                      accent: const Color(0xFFF59E0B),
                      onTap: () => AdminNavigationWrapper.switchTab(context, 8),
                    ),
                    _HeroActionButton(
                      icon: Icons.receipt_long_rounded,
                      label: 'Manage Orders',
                      accent: const Color(0xFF38BDF8),
                      onTap: () => AdminNavigationWrapper.switchTab(context, 1),
                    ),
                    _HeroActionButton(
                      icon: Icons.schedule_rounded,
                      label: 'Time Slots',
                      accent: const Color(0xFFA78BFA),
                      onTap: () => AdminNavigationWrapper.switchTab(context, 4),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  // ─── 2. PRIMARY 4 KPI METRICS GRID ────────────────────────────────────────

  Widget _buildKpiMetrics(bool isMobile) {
    return StreamBuilder<Map<String, dynamic>>(
      stream: context.watch<FirebaseAdminService>().getAnalyticsStream(),
      builder: (context, snapshot) {
        final loading   = snapshot.connectionState == ConnectionState.waiting;
        final analytics = snapshot.data ?? {};
        final revenue   = (analytics['totalRevenue']      as num?)?.toDouble() ?? 0.0;
        final orders    = analytics['totalOrders']         as int?              ?? 0;
        final avg       = (analytics['averageOrderValue']  as num?)?.toDouble() ?? 0.0;
        final counts    = analytics['statusCounts']        as Map<String, dynamic>? ?? {};
        final completed = (counts['completed'] as num?)?.toInt() ?? 0;
        final inWash    = ((counts['processing'] as num?)?.toInt() ?? 0) +
                          ((counts['in_progress'] as num?)?.toInt() ?? 0);
        final compRate  = orders > 0 ? (completed / orders * 100) : 0.0;

        final cards = [
          _ModernKpiCard(
            title: 'Total Revenue',
            value: loading ? '—' : '£${revenue.toStringAsFixed(2)}',
            subtitle: 'Gross sales across all channels',
            trend: '+12.4% this month',
            isPositive: true,
            icon: Icons.payments_rounded,
            accent: _P.emerald,
            accentSoft: _P.emeraldSoft,
            loading: loading,
            onTap: () => AdminNavigationWrapper.switchTab(context, 1),
          ),
          _ModernKpiCard(
            title: 'Total Orders',
            value: loading ? '—' : '$orders',
            subtitle: 'Customer orders recorded',
            trend: 'Live Firestore stream',
            isPositive: true,
            icon: Icons.shopping_bag_rounded,
            accent: _P.azure,
            accentSoft: _P.azureSoft,
            loading: loading,
            onTap: () => AdminNavigationWrapper.switchTab(context, 1),
          ),
          _ModernKpiCard(
            title: 'Average Order Value',
            value: loading ? '—' : '£${avg.toStringAsFixed(2)}',
            subtitle: '$inWash active in eco-wash',
            trend: '+5.8% avg basket',
            isPositive: true,
            icon: Icons.trending_up_rounded,
            accent: _P.violet,
            accentSoft: _P.violetSoft,
            loading: loading,
            onTap: () => AdminNavigationWrapper.switchTab(context, 1),
          ),
          _ModernKpiCard(
            title: 'Completion Rate',
            value: loading ? '—' : '${compRate.toStringAsFixed(1)}%',
            subtitle: '$completed completed orders',
            trend: 'Target: 98.0%',
            isPositive: true,
            icon: Icons.verified_rounded,
            accent: _P.amber,
            accentSoft: _P.amberSoft,
            loading: loading,
            onTap: () => AdminNavigationWrapper.switchTab(context, 1),
          ),
        ];

        if (isMobile) {
          return Column(
            children: cards
                .map((c) => Padding(
                      padding: const EdgeInsets.only(bottom: 14),
                      child: c,
                    ))
                .toList(),
          );
        }

        return LayoutBuilder(
          builder: (context, constraints) {
            final double cardWidth = (constraints.maxWidth - (3 * 16)) / 4;
            return Wrap(
              spacing: 16,
              runSpacing: 16,
              children: cards.map((c) => SizedBox(width: cardWidth, child: c)).toList(),
            );
          },
        );
      },
    );
  }

  // ─── 3. LIVE FLEET & LAUNDRY PIPELINE STEPPER ─────────────────────────────

  Widget _buildOrderPipeline(bool isMobile) {
    return StreamBuilder<List<Map<String, dynamic>>>(
      stream: context.watch<FirebaseAdminService>().getOrdersStream(),
      builder: (context, snapshot) {
        final orders = snapshot.data ?? [];
        
        int placedCount = 0;
        int facilityCount = 0;
        int vanCount = 0;
        int deliveredCount = 0;

        for (final o in orders) {
          final st = (o['status'] as String? ?? '').toLowerCase();
          if (st == 'pending' || st == 'confirmed') {
            placedCount++;
          } else if (st == 'processing' || st == 'in_progress') {
            facilityCount++;
          } else if (st == 'ready' || st == 'out_for_delivery') {
            vanCount++;
          } else if (st == 'delivered' || st == 'completed') {
            deliveredCount++;
          }
        }

        final stages = [
          _PipelineStage(
            stage: '1. Order Placed',
            subtitle: 'Awaiting van pickup',
            count: placedCount,
            icon: Icons.calendar_today_rounded,
            color: _P.amber,
            bgColor: _P.amberSoft,
          ),
          _PipelineStage(
            stage: '2. Facility Care',
            subtitle: 'Eco solvent wash & iron',
            count: facilityCount,
            icon: Icons.local_laundry_service_rounded,
            color: _P.azure,
            bgColor: _P.azureSoft,
          ),
          _PipelineStage(
            stage: '3. Van Dispatch',
            subtitle: 'En route to customer door',
            count: vanCount,
            icon: Icons.local_shipping_rounded,
            color: _P.teal,
            bgColor: _P.tealSoft,
          ),
          _PipelineStage(
            stage: '4. Delivered',
            subtitle: 'Completed master care',
            count: deliveredCount,
            icon: Icons.task_alt_rounded,
            color: _P.emerald,
            bgColor: _P.emeraldSoft,
          ),
        ];

        return Container(
          padding: const EdgeInsets.all(22),
          decoration: BoxDecoration(
            color: _P.card,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: _P.border),
            boxShadow: [
              BoxShadow(
                color: Colors.black.withValues(alpha: 0.03),
                blurRadius: 14,
                offset: const Offset(0, 4),
              ),
            ],
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Container(
                    width: 36,
                    height: 36,
                    decoration: BoxDecoration(
                      color: _P.forestDark,
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: const Icon(Icons.alt_route_rounded, color: Colors.white, size: 18),
                  ),
                  const SizedBox(width: 12),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Live Order & Van Dispatch Pipeline',
                          style: _T.heading(16, w: FontWeight.w800)),
                      Text('Active workflow stages from doorstep to facility and back',
                          style: _T.body(11.5, c: _P.textMuted)),
                    ],
                  ),
                  const Spacer(),
                  InkWell(
                    onTap: () => AdminNavigationWrapper.switchTab(context, 1),
                    borderRadius: BorderRadius.circular(8),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                      child: Row(
                        children: [
                          Text('Open Orders List',
                              style: _T.label(12, c: _P.azure)),
                          const SizedBox(width: 4),
                          const Icon(Icons.arrow_forward_rounded, color: _P.azure, size: 14),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 20),

              if (isMobile)
                Column(
                  children: stages
                      .map((s) => Padding(
                            padding: const EdgeInsets.only(bottom: 12),
                            child: s,
                          ))
                      .toList(),
                )
              else
                Row(
                  children: stages.asMap().entries.map((entry) {
                    final isLast = entry.key == stages.length - 1;
                    return Expanded(
                      child: Row(
                        children: [
                          Expanded(child: entry.value),
                          if (!isLast)
                            const Padding(
                              padding: EdgeInsets.symmetric(horizontal: 6),
                              child: Icon(Icons.chevron_right_rounded,
                                  color: Color(0xFFCBD5E1), size: 22),
                            ),
                        ],
                      ),
                    );
                  }).toList(),
                ),
            ],
          ),
        );
      },
    );
  }

  // ─── 4. SPLIT MID SECTION: WEEKLY VOLUME + OPERATIONAL HEALTH ─────────────

  Widget _buildMidSection(bool isMobile) {
    if (isMobile) {
      return Column(
        children: [
          _buildWeeklyVolumeCard(),
          const SizedBox(height: 20),
          _buildOperationsHealthCard(),
        ],
      );
    }

    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Expanded(flex: 11, child: _buildWeeklyVolumeCard()),
        const SizedBox(width: 20),
        Expanded(flex: 9, child: _buildOperationsHealthCard()),
      ],
    );
  }

  Widget _buildWeeklyVolumeCard() {
    return Container(
      padding: const EdgeInsets.all(22),
      decoration: BoxDecoration(
        color: _P.card,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: _P.border),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.03),
            blurRadius: 14,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  color: _P.azureSoft,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: const Icon(Icons.bar_chart_rounded, color: _P.azure, size: 20),
              ),
              const SizedBox(width: 12),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Weekly Order Volume & Dispatch Trend',
                      style: _T.heading(15, w: FontWeight.w800)),
                  Text('Volume distribution across the past 7 days',
                      style: _T.body(11.5, c: _P.textMuted)),
                ],
              ),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                decoration: BoxDecoration(
                  color: _P.emeraldSoft,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _P.emerald.withValues(alpha: 0.2)),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.trending_up_rounded, color: _P.emerald, size: 14),
                    const SizedBox(width: 4),
                    Text('+18% vs avg',
                        style: _T.label(11, c: _P.emerald)),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 24),

          // Custom 7-Day Bar Visualizer
          StreamBuilder<List<Map<String, dynamic>>>(
            stream: context.watch<FirebaseAdminService>().getOrdersStream(),
            builder: (context, snapshot) {
              final orders = snapshot.data ?? [];
              final now = DateTime.now();

              // Compute counts for Mon..Sun
              final days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
              final Map<int, int> weekdayCounts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0};

              for (final o in orders) {
                final dt = o['createdAt'] as DateTime?;
                if (dt != null && now.difference(dt).inDays <= 7) {
                  weekdayCounts[dt.weekday] = (weekdayCounts[dt.weekday] ?? 0) + 1;
                }
              }

              final maxCount = weekdayCounts.values.fold<int>(1, (prev, elem) => elem > prev ? elem : prev);

              return Row(
                crossAxisAlignment: CrossAxisAlignment.end,
                mainAxisAlignment: MainAxisAlignment.spaceAround,
                children: List.generate(7, (idx) {
                  final dayIndex = idx + 1; // 1=Mon, 7=Sun
                  final count = weekdayCounts[dayIndex] ?? 0;
                  final isToday = now.weekday == dayIndex;
                  final heightRatio = (count / maxCount).clamp(0.15, 1.0);

                  return Column(
                    children: [
                      Text(
                        '$count',
                        style: GoogleFonts.inter(
                          fontSize: 11,
                          fontWeight: FontWeight.w700,
                          color: isToday ? _P.azure : _P.textMuted,
                        ),
                      ),
                      const SizedBox(height: 6),
                      Container(
                        width: 28,
                        height: 120 * heightRatio,
                        decoration: BoxDecoration(
                          gradient: LinearGradient(
                            begin: Alignment.bottomCenter,
                            end: Alignment.topCenter,
                            colors: isToday
                                ? [_P.azure, const Color(0xFF60A5FA)]
                                : [const Color(0xFFE2E8F0), const Color(0xFFCBD5E1)],
                          ),
                          borderRadius: BorderRadius.circular(8),
                          boxShadow: isToday
                              ? [
                                  BoxShadow(
                                    color: _P.azure.withValues(alpha: 0.35),
                                    blurRadius: 8,
                                    offset: const Offset(0, 3),
                                  ),
                                ]
                              : null,
                        ),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        days[idx],
                        style: GoogleFonts.inter(
                          fontSize: 12,
                          fontWeight: isToday ? FontWeight.w800 : FontWeight.w500,
                          color: isToday ? _P.azure : _P.textSub,
                        ),
                      ),
                    ],
                  );
                }),
              );
            },
          ),
          const SizedBox(height: 20),
          Divider(color: _P.borderSoft, height: 1),
          const SizedBox(height: 14),

          // Footnote
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text('Highest pickup hours: 07:00 – 10:00 GMT',
                  style: _T.body(11.5, c: _P.textMuted)),
              Text('Active Delivery Target: 24h',
                  style: _T.label(11.5, c: _P.forestLight)),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildOperationsHealthCard() {
    return Container(
      padding: const EdgeInsets.all(22),
      decoration: BoxDecoration(
        color: _P.card,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: _P.border),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.03),
            blurRadius: 14,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  color: _P.emeraldSoft,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: const Icon(Icons.eco_rounded, color: _P.emerald, size: 20),
              ),
              const SizedBox(width: 12),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Operational Health & Quality',
                      style: _T.heading(15, w: FontWeight.w800)),
                  Text('Eco-friendly solvent & fleet standards',
                      style: _T.body(11.5, c: _P.textMuted)),
                ],
              ),
            ],
          ),
          const SizedBox(height: 20),

          // 3 Health Metric Items
          _buildHealthRow(
            icon: Icons.electric_bolt_rounded,
            title: 'Electric Fleet Dispatch',
            status: '100% Zero Direct Emissions',
            accent: const Color(0xFF10B981),
          ),
          const SizedBox(height: 14),
          _buildHealthRow(
            icon: Icons.water_drop_rounded,
            title: 'Biodegradable Solvents',
            status: 'Artisan Garment Certified',
            accent: const Color(0xFF0284C7),
          ),
          const SizedBox(height: 14),
          _buildHealthRow(
            icon: Icons.local_shipping_rounded,
            title: 'Active London Postcodes',
            status: 'E1, EC, WC, SW, W1, N1 Covered',
            accent: const Color(0xFF7C3AED),
          ),
          const SizedBox(height: 20),
          Divider(color: _P.borderSoft, height: 1),
          const SizedBox(height: 14),

          // Shortcut to Notices
          InkWell(
            onTap: () => AdminNavigationWrapper.switchTab(context, 8),
            borderRadius: BorderRadius.circular(10),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
              decoration: BoxDecoration(
                color: _P.amberSoft,
                borderRadius: BorderRadius.circular(10),
                border: Border.all(color: _P.amber.withValues(alpha: 0.3)),
              ),
              child: Row(
                children: [
                  const Icon(Icons.campaign_rounded, color: _P.amber, size: 18),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text(
                      'Manage Service Delays & Pop-up Alerts',
                      style: _T.label(12, c: _P.amber),
                    ),
                  ),
                  const Icon(Icons.arrow_forward_ios_rounded, color: _P.amber, size: 12),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildHealthRow({
    required IconData icon,
    required String title,
    required String status,
    required Color accent,
  }) {
    return Row(
      children: [
        Container(
          width: 32,
          height: 32,
          decoration: BoxDecoration(
            color: accent.withValues(alpha: 0.12),
            borderRadius: BorderRadius.circular(8),
          ),
          child: Icon(icon, color: accent, size: 17),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title, style: _T.label(12.5, c: _P.textPrimary)),
              Text(status, style: _T.body(11, c: _P.textMuted)),
            ],
          ),
        ),
        const Icon(Icons.check_circle_rounded, color: _P.emerald, size: 16),
      ],
    );
  }

  // ─── 5. LIVE RECENT ORDERS TABLE ──────────────────────────────────────────

  Widget _buildRecentOrdersCard(bool isMobile) {
    return Container(
      decoration: BoxDecoration(
        color: _P.card,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: _P.border),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.03),
            blurRadius: 14,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header with Filters
          Padding(
            padding: const EdgeInsets.fromLTRB(22, 20, 22, 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      width: 36,
                      height: 36,
                      decoration: BoxDecoration(
                        color: _P.azureSoft,
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: const Icon(Icons.receipt_long_rounded, color: _P.azure, size: 18),
                    ),
                    const SizedBox(width: 12),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Recent Orders & Live Booking Stream',
                            style: _T.heading(16, w: FontWeight.w800)),
                        Text('Live incoming bookings from mobile app and website',
                            style: _T.body(11.5, c: _P.textMuted)),
                      ],
                    ),
                    const Spacer(),
                    _LivePill(color: _P.emerald, text: 'Realtime Sync'),
                  ],
                ),
                const SizedBox(height: 16),

                // Filter Buttons
                SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Row(
                    children: [
                      _buildFilterChip('all', 'All Orders'),
                      _buildFilterChip('pending', 'Pending Pickup'),
                      _buildFilterChip('in_progress', 'Eco-Wash'),
                      _buildFilterChip('out_for_delivery', 'Van Dispatch'),
                      _buildFilterChip('delivered', 'Delivered'),
                    ],
                  ),
                ),
              ],
            ),
          ),
          Divider(color: _P.borderSoft, height: 1),

          // Orders Stream List
          StreamBuilder<List<Map<String, dynamic>>>(
            stream: context.watch<FirebaseAdminService>().getOrdersStream(),
            builder: (context, snapshot) {
              if (snapshot.connectionState == ConnectionState.waiting) {
                return const Padding(
                  padding: EdgeInsets.all(48),
                  child: Center(
                    child: CircularProgressIndicator(strokeWidth: 2, color: _P.azure),
                  ),
                );
              }

              final allOrders = snapshot.data ?? [];
              final filtered = _selectedFilter == 'all'
                  ? allOrders
                  : allOrders.where((o) {
                      final st = (o['status'] as String? ?? '').toLowerCase();
                      if (_selectedFilter == 'pending') return st == 'pending' || st == 'confirmed';
                      if (_selectedFilter == 'in_progress') return st == 'processing' || st == 'in_progress';
                      if (_selectedFilter == 'out_for_delivery') return st == 'ready' || st == 'out_for_delivery';
                      if (_selectedFilter == 'delivered') return st == 'delivered' || st == 'completed';
                      return st == _selectedFilter;
                    }).toList();

              final displayOrders = filtered.take(8).toList();

              if (displayOrders.isEmpty) {
                return Padding(
                  padding: const EdgeInsets.all(56),
                  child: Center(
                    child: Column(
                      children: [
                        const Icon(Icons.inbox_rounded, size: 40, color: Color(0xFFCBD5E1)),
                        const SizedBox(height: 12),
                        Text('No orders in this status category',
                            style: _T.body(13.5, c: _P.textMuted)),
                      ],
                    ),
                  ),
                );
              }

              return Column(
                children: displayOrders.asMap().entries.map((entry) {
                  final i = entry.key;
                  final order = entry.value;
                  final bd = Map<String, dynamic>.from(order['bookingData'] ?? {});
                  final firstName = bd['firstName'] ?? 'Customer';
                  final lastName = bd['lastName'] ?? '';
                  final customerName = '$firstName $lastName'.trim();
                  final phone = bd['phone'] ?? bd['phoneNumber'] ?? 'No phone';
                  final dt = order['createdAt'] as DateTime? ?? DateTime.now();
                  final timeStr = '${dt.hour.toString().padLeft(2, '0')}:${dt.minute.toString().padLeft(2, '0')} • ${dt.day}/${dt.month}';
                  final amt = (order['transactionAmount'] as num?)?.toStringAsFixed(2) ?? '0.00';
                  final st = order['status'] as String? ?? 'pending';
                  final statusCol = _statusColor(st);
                  final isLast = i == displayOrders.length - 1;

                  return _RecentOrderRow(
                    index: i,
                    orderId: '${order['orderId']}',
                    customer: customerName,
                    time: timeStr,
                    phone: phone,
                    amount: '£$amt',
                    statusLabel: _statusLabel(st),
                    statusColor: statusCol,
                    statusKey: st,
                    orderDocId: order['id'] ?? '',
                    isLast: isLast,
                  );
                }).toList(),
              );
            },
          ),

          // Footer
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 14),
            decoration: const BoxDecoration(
              color: Color(0xFFF8FAFC),
              borderRadius: BorderRadius.only(
                bottomLeft: Radius.circular(20),
                bottomRight: Radius.circular(20),
              ),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text('Showing latest incoming bookings',
                    style: _T.body(12, c: _P.textMuted)),
                InkWell(
                  onTap: () => AdminNavigationWrapper.switchTab(context, 1),
                  child: Row(
                    children: [
                      Text('View All Orders Screen',
                          style: _T.label(12, c: _P.azure)),
                      const SizedBox(width: 4),
                      const Icon(Icons.arrow_forward_rounded, size: 14, color: _P.azure),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildFilterChip(String key, String label) {
    final isSelected = _selectedFilter == key;
    return Padding(
      padding: const EdgeInsets.only(right: 8),
      child: InkWell(
        onTap: () => setState(() => _selectedFilter = key),
        borderRadius: BorderRadius.circular(16),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
          decoration: BoxDecoration(
            color: isSelected ? _P.azure : const Color(0xFFF1F5F9),
            borderRadius: BorderRadius.circular(16),
          ),
          child: Text(
            label,
            style: GoogleFonts.inter(
              fontSize: 12,
              fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
              color: isSelected ? Colors.white : _P.textSub,
            ),
          ),
        ),
      ),
    );
  }
}

// ─── PIPELINE STAGE CARD ──────────────────────────────────────────────────────

class _PipelineStage extends StatelessWidget {
  final String stage;
  final String subtitle;
  final int count;
  final IconData icon;
  final Color color;
  final Color bgColor;

  const _PipelineStage({
    required this.stage,
    required this.subtitle,
    required this.count,
    required this.icon,
    required this.color,
    required this.bgColor,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: color.withValues(alpha: 0.25)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(icon, color: color, size: 18),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                decoration: BoxDecoration(
                  color: color,
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Text(
                  '$count',
                  style: GoogleFonts.inter(
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                    color: Colors.white,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Text(stage, style: GoogleFonts.inter(fontSize: 12.5, fontWeight: FontWeight.w700, color: color)),
          const SizedBox(height: 2),
          Text(subtitle, style: GoogleFonts.inter(fontSize: 10.5, color: _P.textSub)),
        ],
      ),
    );
  }
}

// ─── MODERN KPI CARD ──────────────────────────────────────────────────────────

class _ModernKpiCard extends StatelessWidget {
  final String title;
  final String value;
  final String subtitle;
  final String trend;
  final bool isPositive;
  final IconData icon;
  final Color accent;
  final Color accentSoft;
  final bool loading;
  final VoidCallback? onTap;

  const _ModernKpiCard({
    required this.title,
    required this.value,
    required this.subtitle,
    required this.trend,
    required this.isPositive,
    required this.icon,
    required this.accent,
    required this.accentSoft,
    required this.loading,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(20),
      child: Container(
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          color: _P.card,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: _P.border),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withValues(alpha: 0.03),
              blurRadius: 14,
              offset: const Offset(0, 4),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  width: 44,
                  height: 44,
                  decoration: BoxDecoration(
                    color: accentSoft,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Icon(icon, color: accent, size: 22),
                ),
                const Spacer(),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                  decoration: BoxDecoration(
                    color: isPositive ? _P.emeraldSoft : _P.roseSoft,
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(
                        isPositive ? Icons.arrow_upward_rounded : Icons.arrow_downward_rounded,
                        size: 11,
                        color: isPositive ? _P.emerald : _P.rose,
                      ),
                      const SizedBox(width: 3),
                      Text(trend,
                          style: _T.label(10.5, c: isPositive ? _P.emerald : _P.rose)),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 18),
            loading
                ? Container(
                    width: 90,
                    height: 24,
                    decoration: BoxDecoration(
                      color: _P.borderSoft,
                      borderRadius: BorderRadius.circular(6),
                    ),
                  )
                : Text(value, style: _T.heading(24, w: FontWeight.w800)),
            const SizedBox(height: 4),
            Text(title, style: _T.label(13, c: _P.textPrimary)),
            const SizedBox(height: 2),
            Text(subtitle, style: _T.body(11, c: _P.textMuted)),
          ],
        ),
      ),
    );
  }
}

// ─── RECENT ORDER ROW WITH QUICK STATUS DIALOG ───────────────────────────────

class _RecentOrderRow extends StatelessWidget {
  final int index;
  final String orderId;
  final String customer;
  final String phone;
  final String time;
  final String amount;
  final String statusLabel;
  final Color statusColor;
  final String statusKey;
  final String orderDocId;
  final bool isLast;

  const _RecentOrderRow({
    required this.index,
    required this.orderId,
    required this.customer,
    required this.phone,
    required this.time,
    required this.amount,
    required this.statusLabel,
    required this.statusColor,
    required this.statusKey,
    required this.orderDocId,
    required this.isLast,
  });

  @override
  Widget build(BuildContext context) {
    final initials = customer.isNotEmpty
        ? customer.split(' ').map((e) => e.isNotEmpty ? e[0] : '').take(2).join()
        : 'C';

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 13),
          child: Row(
            children: [
              // Avatar circle with initials
              CircleAvatar(
                radius: 19,
                backgroundColor: statusColor.withValues(alpha: 0.14),
                child: Text(
                  initials.toUpperCase(),
                  style: GoogleFonts.inter(
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                    color: statusColor,
                  ),
                ),
              ),
              const SizedBox(width: 14),

              // Customer & Order Info
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Text('#$orderId',
                            style: GoogleFonts.inter(
                              fontSize: 13,
                              fontWeight: FontWeight.w700,
                              color: _P.textPrimary,
                            )),
                        const SizedBox(width: 8),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                          decoration: BoxDecoration(
                            color: statusColor.withValues(alpha: 0.12),
                            borderRadius: BorderRadius.circular(16),
                            border: Border.all(color: statusColor.withValues(alpha: 0.3)),
                          ),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Icon(_statusIcon(statusKey), size: 10, color: statusColor),
                              const SizedBox(width: 4),
                              Text(statusLabel,
                                  style: _T.label(10, c: statusColor)),
                            ],
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 3),
                    Text('$customer • $phone • $time',
                        style: _T.body(11, c: _P.textMuted),
                        overflow: TextOverflow.ellipsis),
                  ],
                ),
              ),

              // Price
              Text(
                amount,
                style: GoogleFonts.outfit(
                  fontSize: 15,
                  fontWeight: FontWeight.w800,
                  color: _P.emerald,
                ),
              ),
              const SizedBox(width: 12),

              // Quick Action Button
              IconButton(
                icon: const Icon(Icons.more_vert_rounded, color: Color(0xFF94A3B8), size: 18),
                tooltip: 'Quick Status Change',
                onPressed: () => _showQuickStatusDialog(context),
              ),
            ],
          ),
        ),
        if (!isLast) Divider(height: 1, color: _P.borderSoft, indent: 22, endIndent: 22),
      ],
    );
  }

  void _showQuickStatusDialog(BuildContext context) {
    final adminService = Provider.of<FirebaseAdminService>(context, listen: false);

    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
        title: Row(
          children: [
            const Icon(Icons.tune_rounded, color: _P.azure, size: 20),
            const SizedBox(width: 10),
            Text('Update Order #$orderId', style: _T.heading(16)),
          ],
        ),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Quickly advance status for $customer:', style: _T.body(12.5)),
            const SizedBox(height: 14),
            _statusOption(ctx, adminService, 'confirmed', 'Confirmed & Scheduled', _P.amber),
            _statusOption(ctx, adminService, 'in_progress', 'In Eco-Wash Facility', _P.azure),
            _statusOption(ctx, adminService, 'out_for_delivery', 'Out for Van Delivery', _P.teal),
            _statusOption(ctx, adminService, 'delivered', 'Delivered & Completed', _P.emerald),
            _statusOption(ctx, adminService, 'cancelled', 'Cancel Order', _P.rose),
          ],
        ),
      ),
    );
  }

  Widget _statusOption(BuildContext ctx, FirebaseAdminService srv, String key, String label, Color col) {
    return ListTile(
      dense: true,
      contentPadding: EdgeInsets.zero,
      leading: Icon(_statusIcon(key), color: col, size: 18),
      title: Text(label, style: _T.label(12.5, c: col)),
      onTap: () async {
        Navigator.pop(ctx);
        if (orderDocId.isNotEmpty) {
          await srv.updateOrderStatus(orderDocId, key);
        }
      },
    );
  }
}

// ─── UI PILLS & HELPERS ───────────────────────────────────────────────────────

class _LivePill extends StatelessWidget {
  final Color color;
  final String text;

  const _LivePill({required this.color, required this.text});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.15),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: color.withValues(alpha: 0.35)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 7,
            height: 7,
            decoration: BoxDecoration(
              color: color,
              shape: BoxShape.circle,
            ),
          ),
          const SizedBox(width: 6),
          Text(
            text,
            style: GoogleFonts.inter(
              fontSize: 10.5,
              fontWeight: FontWeight.w700,
              color: color,
              letterSpacing: 0.3,
            ),
          ),
        ],
      ),
    );
  }
}

class _PillTag extends StatelessWidget {
  final IconData icon;
  final String text;
  final Color color;

  const _PillTag({required this.icon, required this.text, required this.color});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.08),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.white.withValues(alpha: 0.14)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, color: color, size: 13),
          const SizedBox(width: 5),
          Text(
            text,
            style: GoogleFonts.inter(
              fontSize: 11,
              fontWeight: FontWeight.w600,
              color: Colors.white.withValues(alpha: 0.9),
            ),
          ),
        ],
      ),
    );
  }
}

class _HeroActionButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color accent;
  final VoidCallback onTap;

  const _HeroActionButton({
    required this.icon,
    required this.label,
    required this.accent,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
        decoration: BoxDecoration(
          color: Colors.white.withValues(alpha: 0.1),
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: Colors.white.withValues(alpha: 0.16)),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(icon, color: accent, size: 16),
            const SizedBox(width: 8),
            Text(
              label,
              style: GoogleFonts.inter(
                fontSize: 12,
                fontWeight: FontWeight.w600,
                color: Colors.white,
              ),
            ),
            const SizedBox(width: 6),
            const Icon(Icons.arrow_forward_rounded, color: Colors.white, size: 13),
          ],
        ),
      ),
    );
  }
}

// ─── COMPATIBILITY SHIMS ──────────────────────────────────────────────────────

class DashboardMetricCard extends StatelessWidget {
  final String title;
  final String value;
  final IconData icon;
  final Color color;
  final String subtitle;
  final String trend;
  final bool isPositive;
  final VoidCallback? onTap;

  const DashboardMetricCard({
    super.key,
    required this.title,
    required this.value,
    required this.icon,
    required this.color,
    required this.subtitle,
    required this.trend,
    required this.isPositive,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return _ModernKpiCard(
      title: title,
      value: value,
      subtitle: subtitle,
      trend: trend,
      isPositive: isPositive,
      icon: icon,
      accent: color,
      accentSoft: color.withValues(alpha: 0.1),
      loading: false,
      onTap: onTap,
    );
  }
}

class QuickStatsCard extends StatelessWidget {
  final String title;
  final Stream stream;
  final String Function(List) builder;
  final IconData icon;
  final Color accent;
  final Color accentSoft;

  const QuickStatsCard({
    super.key,
    required this.title,
    required this.stream,
    required this.builder,
    required this.icon,
    Color? color,
    Color? accent,
    Color? accentSoft,
  })  : accent     = accent     ?? color ?? const Color(0xFF2563EB),
        accentSoft = accentSoft ?? const Color(0xFFEFF4FF);

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        color: _P.card,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: _P.border),
      ),
      child: Row(
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(color: accentSoft, borderRadius: BorderRadius.circular(10)),
            child: Icon(icon, color: accent, size: 20),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: _T.body(11.5, c: _P.textMuted)),
                const SizedBox(height: 2),
                StreamBuilder(
                  stream: stream,
                  builder: (context, snapshot) {
                    final data = snapshot.data ?? [];
                    final val = builder(data is List ? data : []);
                    return Text(val, style: _T.heading(20, w: FontWeight.w800, c: accent));
                  },
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
