import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:url_launcher/url_launcher.dart';
import '../widgets/app_ui.dart';

/// Membership Screen matching the compact, proportional Membership.html mockup.
class MembershipScreen extends StatefulWidget {
  const MembershipScreen({super.key});

  @override
  State<MembershipScreen> createState() => _MembershipScreenState();
}

class _MembershipScreenState extends State<MembershipScreen> with SingleTickerProviderStateMixin {
  // Plan: 'a' for Annual, 'm' for Monthly
  String _selectedPlan = 'a';
  double _ordersPerMonth = 3.0;

  late final AnimationController _shimmer;

  @override
  void initState() {
    super.initState();
    _shimmer = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 3600),
    )..repeat();
  }

  @override
  void dispose() {
    _shimmer.dispose();
    super.dispose();
  }

  Future<void> _callToSubscribe() async {
    final Uri phoneUri = Uri(scheme: 'tel', path: '+447424866802');
    try {
      if (!await launchUrl(phoneUri) && mounted) {
        showAppSnack(context, 'Could not open phone. Call +44 7424 866802', error: true);
      }
    } catch (_) {
      if (mounted) showAppSnack(context, 'Could not open phone. Call +44 7424 866802', error: true);
    }
  }

  void _goBack() {
    if (Navigator.of(context).canPop()) {
      Navigator.of(context).pop();
    } else {
      Navigator.of(context).pushReplacementNamed('/more');
    }
  }

  double get _planAnnualCost => _selectedPlan == 'a' ? 35.88 : 47.88;
  double get _feesSaved => _ordersPerMonth * 12 * 2.99;
  double get _netSavings => (_feesSaved - _planAnnualCost).clamp(0.0, 9999.0);

  @override
  Widget build(BuildContext context) {
    final isAnnual = _selectedPlan == 'a';
    final captionText = isAnnual
        ? 'Annual · £2.99/mo · £35.88 per year'
        : 'Monthly · £3.99/mo · billed monthly';

    return Scaffold(
      backgroundColor: const Color(0xFF1245B5),
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              Color(0xFF2F7BF5),
              Color(0xFF1C61E4),
              Color(0xFF1245B5),
            ],
            stops: [0.0, 0.4, 1.0],
          ),
        ),
        child: Stack(
          children: [
            // Ambient glow circles
            Positioned(
              right: -160,
              top: -150,
              child: Container(
                width: 380,
                height: 380,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: Colors.white.withValues(alpha: 0.08),
                ),
              ),
            ),
            Positioned(
              left: -230,
              bottom: 100,
              child: Container(
                width: 440,
                height: 440,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: Colors.white.withValues(alpha: 0.04),
                ),
              ),
            ),

            SafeArea(
              bottom: false,
              child: Column(
                children: [
                  // App Bar (40px glass back button, 18px title)
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 8),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        GestureDetector(
                          onTap: _goBack,
                          child: Container(
                            width: 40,
                            height: 40,
                            decoration: BoxDecoration(
                              shape: BoxShape.circle,
                              color: Colors.white.withValues(alpha: 0.18),
                              border: Border.all(
                                color: Colors.white.withValues(alpha: 0.25),
                                width: 1.5,
                              ),
                            ),
                            child: const Center(
                              child: Icon(
                                Icons.arrow_back_ios_new_rounded,
                                color: Colors.white,
                                size: 17,
                              ),
                            ),
                          ),
                        ),
                        Text(
                          'Membership',
                          style: GoogleFonts.plusJakartaSans(
                            fontSize: 18,
                            fontWeight: FontWeight.w800,
                            color: Colors.white,
                          ),
                        ),
                        const SizedBox(width: 40),
                      ],
                    ),
                  ),

                  // Main Scrollable Area
                  Expanded(
                    child: SingleChildScrollView(
                      physics: const BouncingScrollPhysics(parent: AlwaysScrollableScrollPhysics()),
                      padding: const EdgeInsets.fromLTRB(18, 6, 18, 140),
                      child: Center(
                        child: ConstrainedBox(
                          constraints: const BoxConstraints(maxWidth: 480),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.stretch,
                            children: [
                              // Hero Card (.mc)
                              _buildHeroCard(),
                              const SizedBox(height: 14),

                              // Plan Selector (.pl)
                              _buildPlanSelector(),
                              const SizedBox(height: 14),

                              // "What you get" Card
                              _buildBenefitsCard(),
                              const SizedBox(height: 14),

                              // "How much will you save?" Interactive Calculator Card
                              _buildCalculatorCard(),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),

            // Fixed Bottom CTA Dock (.cta)
            Positioned(
              left: 0,
              right: 0,
              bottom: 0,
              child: _buildBottomDock(captionText),
            ),
          ],
        ),
      ),
    );
  }

  // ── Hero Card (.mc) ───────────────────────────────────────────────────────

  Widget _buildHeroCard() {
    return Container(
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(28),
        gradient: const LinearGradient(
          colors: [Color(0xFF0A2468), Color(0xFF1A3FA3)],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        border: Border.all(color: const Color(0xFFFFB400), width: 2.2),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF02104C).withValues(alpha: 0.6),
            blurRadius: 28,
            offset: const Offset(0, 14),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header Row: Brand Logo & "MEMBER" Badge
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              RichText(
                text: TextSpan(
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 21,
                    fontWeight: FontWeight.w800,
                    color: Colors.white,
                    letterSpacing: -0.6,
                  ),
                  children: const [
                    TextSpan(text: 'Dryclean'),
                    TextSpan(
                      text: 'Plus+',
                      style: TextStyle(color: Color(0xFFFFC73A)),
                    ),
                  ],
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(999),
                  color: const Color(0xFFFFC73A).withValues(alpha: 0.18),
                  border: Border.all(
                    color: const Color(0xFFFFC73A).withValues(alpha: 0.7),
                    width: 1.5,
                  ),
                ),
                child: Text(
                  'MEMBER',
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 11.5,
                    fontWeight: FontWeight.w800,
                    color: const Color(0xFFFFC73A),
                    letterSpacing: 0.8,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 18),

          // Main Headline
          Text(
            'Skip the service fee,\nevery order.',
            style: GoogleFonts.plusJakartaSans(
              fontSize: 27,
              fontWeight: FontWeight.w800,
              color: Colors.white,
              height: 1.15,
              letterSpacing: -0.8,
            ),
          ),
          const SizedBox(height: 16),

          // Bottom Gold Coin Chip
          Row(
            children: [
              // 44x44 Bobbing Gold Coin
              Container(
                width: 44,
                height: 44,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  gradient: const RadialGradient(
                    center: Alignment(-0.35, -0.4),
                    colors: [Color(0xFFFFF0B8), Color(0xFFFFC73A), Color(0xFFC98A00)],
                    stops: [0.0, 0.45, 1.0],
                  ),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withValues(alpha: 0.25),
                      blurRadius: 6,
                      offset: const Offset(0, 3),
                    ),
                  ],
                ),
                child: const Center(
                  child: Icon(
                    Icons.local_laundry_service_rounded,
                    color: Color(0xFF0A2468),
                    size: 22,
                  ),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: RichText(
                  text: TextSpan(
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 14,
                      fontWeight: FontWeight.w600,
                      color: const Color(0xFFDDE8FF),
                    ),
                    children: const [
                      TextSpan(text: 'Save '),
                      TextSpan(
                        text: '£2.99',
                        style: TextStyle(
                          color: Color(0xFFFFC73A),
                          fontWeight: FontWeight.w800,
                        ),
                      ),
                      TextSpan(text: ' on every order you place'),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  // ── Plan Selector (.pl) ───────────────────────────────────────────────────

  Widget _buildPlanSelector() {
    return Row(
      children: [
        // Monthly Plan
        Expanded(
          child: _buildPlanOption(
            planKey: 'm',
            title: 'Monthly',
            price: '£3.99 / mo',
            badge: null,
          ),
        ),
        const SizedBox(width: 10),

        // Annual Plan
        Expanded(
          child: _buildPlanOption(
            planKey: 'a',
            title: 'Annual',
            price: '£2.99 / mo',
            badge: 'Save £12',
          ),
        ),
      ],
    );
  }

  Widget _buildPlanOption({
    required String planKey,
    required String title,
    required String price,
    String? badge,
  }) {
    final isSelected = _selectedPlan == planKey;

    return GestureDetector(
      onTap: () => setState(() => _selectedPlan = planKey),
      child: Stack(
        clipBehavior: Clip.none,
        children: [
          AnimatedContainer(
            duration: const Duration(milliseconds: 200),
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
            decoration: BoxDecoration(
              color: isSelected ? Colors.white : Colors.white.withValues(alpha: 0.16),
              borderRadius: BorderRadius.circular(20),
              border: isSelected
                  ? Border.all(color: const Color(0xFFFFC73A), width: 3)
                  : Border.all(color: Colors.white.withValues(alpha: 0.35), width: 1.5),
              boxShadow: isSelected
                  ? [
                      BoxShadow(
                        color: const Color(0xFF02104C).withValues(alpha: 0.4),
                        blurRadius: 18,
                        offset: const Offset(0, 8),
                      ),
                    ]
                  : null,
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 15,
                    fontWeight: FontWeight.w800,
                    color: isSelected ? const Color(0xFF0B1F5B) : Colors.white,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  price,
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: isSelected ? const Color(0xFF1553D6) : const Color(0xFFDDE8FF),
                  ),
                ),
              ],
            ),
          ),
          if (badge != null)
            Positioned(
              right: 8,
              top: -8,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFC73A),
                  borderRadius: BorderRadius.circular(999),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withValues(alpha: 0.25),
                      blurRadius: 6,
                    ),
                  ],
                ),
                child: Text(
                  badge,
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 11,
                    fontWeight: FontWeight.w800,
                    color: const Color(0xFF0B1F5B),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }

  // ── "What you get" Card ───────────────────────────────────────────────────

  Widget _buildBenefitsCard() {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(26),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF02104C).withValues(alpha: 0.35),
            blurRadius: 28,
            offset: const Offset(0, 14),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'What you get',
            style: GoogleFonts.plusJakartaSans(
              fontSize: 17,
              fontWeight: FontWeight.w800,
              color: const Color(0xFF0B1F5B),
              letterSpacing: -0.2,
            ),
          ),
          const SizedBox(height: 14),

          _buildBenefitRow(
            icon: Icons.local_offer_rounded,
            title: 'No service fee',
            subtitle: 'Skip the £2.99 fee on every order',
            colorA: const Color(0xFF0B6E64),
            colorB: const Color(0xFF12A38A),
          ),
          const SizedBox(height: 12),

          _buildBenefitRow(
            icon: Icons.access_time_filled_rounded,
            title: 'Priority slots',
            subtitle: 'Pick collection times first',
            colorA: const Color(0xFF4338CA),
            colorB: const Color(0xFF6D4AFF),
          ),
          const SizedBox(height: 12),

          _buildBenefitRow(
            icon: Icons.card_giftcard_rounded,
            title: 'Member offers',
            subtitle: 'Early access to deals and prepaid packs',
            colorA: const Color(0xFFE26A00),
            colorB: const Color(0xFFFFB400),
          ),
          const SizedBox(height: 12),

          _buildBenefitRow(
            icon: Icons.phone_rounded,
            title: 'Join by phone',
            subtitle: 'One quick call and you’re in',
            colorA: const Color(0xFF1553D6),
            colorB: const Color(0xFF3B82F6),
          ),
        ],
      ),
    );
  }

  Widget _buildBenefitRow({
    required IconData icon,
    required String title,
    required String subtitle,
    required Color colorA,
    required Color colorB,
  }) {
    return Row(
      children: [
        Container(
          width: 40,
          height: 40,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(14),
            gradient: LinearGradient(
              colors: [colorA, colorB],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            boxShadow: [
              BoxShadow(
                color: colorA.withValues(alpha: 0.35),
                blurRadius: 10,
                offset: const Offset(0, 4),
              ),
            ],
          ),
          child: Center(
            child: Icon(icon, color: Colors.white, size: 20),
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                title,
                style: GoogleFonts.plusJakartaSans(
                  fontSize: 15.5,
                  fontWeight: FontWeight.w800,
                  color: const Color(0xFF0B1F5B),
                ),
              ),
              const SizedBox(height: 1),
              Text(
                subtitle,
                style: GoogleFonts.plusJakartaSans(
                  fontSize: 13,
                  fontWeight: FontWeight.w600,
                  color: const Color(0xFF5B6B9A),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

  // ── "How much will you save?" Interactive Card ────────────────────────────

  Widget _buildCalculatorCard() {
    final int orders = _ordersPerMonth.round();
    final double net = _netSavings;
    final bool hasSaving = net > 0.05;

    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(26),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF02104C).withValues(alpha: 0.35),
            blurRadius: 28,
            offset: const Offset(0, 14),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'How much will you save?',
            style: GoogleFonts.plusJakartaSans(
              fontSize: 17,
              fontWeight: FontWeight.w800,
              color: const Color(0xFF0B1F5B),
              letterSpacing: -0.2,
            ),
          ),
          const SizedBox(height: 2),
          Text(
            'Based on the £2.99 service fee per order',
            style: GoogleFonts.plusJakartaSans(
              fontSize: 13,
              fontWeight: FontWeight.w600,
              color: const Color(0xFF5B6B9A),
            ),
          ),
          const SizedBox(height: 14),

          // Slider Value Row
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                'Orders a month',
                style: GoogleFonts.plusJakartaSans(
                  fontSize: 14,
                  fontWeight: FontWeight.w800,
                  color: const Color(0xFF0B1F5B),
                ),
              ),
              Text(
                '$orders ${orders > 1 ? "orders" : "order"}',
                style: GoogleFonts.plusJakartaSans(
                  fontSize: 14,
                  fontWeight: FontWeight.w800,
                  color: const Color(0xFF1553D6),
                ),
              ),
            ],
          ),
          const SizedBox(height: 4),

          // Slider
          SliderTheme(
            data: SliderTheme.of(context).copyWith(
              trackHeight: 10,
              activeTrackColor: const Color(0xFF1553D6),
              inactiveTrackColor: const Color(0xFFE4EBFB),
              thumbColor: Colors.white,
              thumbShape: const RoundSliderThumbShape(
                enabledThumbRadius: 13,
                elevation: 4,
              ),
              overlayShape: const RoundSliderOverlayShape(overlayRadius: 20),
            ),
            child: Slider(
              value: _ordersPerMonth,
              min: 1.0,
              max: 8.0,
              divisions: 7,
              onChanged: (val) => setState(() => _ordersPerMonth = val),
            ),
          ),
          const SizedBox(height: 8),

          // Result Box (.res)
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
            decoration: BoxDecoration(
              color: const Color(0xFFE4F7F0),
              borderRadius: BorderRadius.circular(18),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'You could save',
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 12.5,
                    fontWeight: FontWeight.w700,
                    color: const Color(0xFF0B6E4A),
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  '£${net.toStringAsFixed(2)}',
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 30,
                    fontWeight: FontWeight.w800,
                    color: const Color(0xFF0B6E4A),
                    letterSpacing: -0.6,
                    height: 1.1,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  hasSaving
                      ? 'You skip £${_feesSaved.toStringAsFixed(2)} in fees and pay £${_planAnnualCost.toStringAsFixed(2)}.'
                      : 'At this level you roughly break even — more orders means more saved.',
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 12.5,
                    fontWeight: FontWeight.w600,
                    color: const Color(0xFF3B7F66),
                  ),
                ),
                Text(
                  'a year',
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 12.5,
                    fontWeight: FontWeight.w600,
                    color: const Color(0xFF3B7F66),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  // ── Fixed Bottom CTA Dock (.cta) ──────────────────────────────────────────

  Widget _buildBottomDock(String captionText) {
    return Container(
      padding: EdgeInsets.fromLTRB(
        18,
        14,
        18,
        14 + MediaQuery.of(context).padding.bottom,
      ),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [
            Colors.transparent,
            const Color(0xFF0A2468).withValues(alpha: 0.92),
          ],
          stops: const [0.0, 0.4],
        ),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            captionText,
            style: GoogleFonts.plusJakartaSans(
              fontSize: 13.5,
              fontWeight: FontWeight.w700,
              color: const Color(0xFFDDE8FF),
            ),
          ),
          const SizedBox(height: 8),

          // Big 56px Gold Button (.next)
          GestureDetector(
            onTap: _callToSubscribe,
            child: Container(
              height: 56,
              width: double.infinity,
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(999),
                gradient: const LinearGradient(
                  colors: [Color(0xFFFFD25E), Color(0xFFFFB400)],
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                ),
                boxShadow: [
                  BoxShadow(
                    color: const Color(0xFFFFB400).withValues(alpha: 0.6),
                    blurRadius: 18,
                    offset: const Offset(0, 8),
                  ),
                ],
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Icon(Icons.phone_rounded, color: Color(0xFF0B1F5B), size: 20),
                  const SizedBox(width: 10),
                  Text(
                    'CALL TO SUBSCRIBE',
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 16,
                      fontWeight: FontWeight.w800,
                      color: const Color(0xFF0B1F5B),
                      letterSpacing: 0.8,
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 6),

          // Phone Link
          GestureDetector(
            onTap: _callToSubscribe,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Icon(Icons.phone_in_talk_rounded, color: Color(0xFFDDE8FF), size: 14),
                const SizedBox(width: 6),
                Text(
                  '+44 7424 866802',
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 14,
                    fontWeight: FontWeight.w700,
                    color: const Color(0xFFDDE8FF),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
