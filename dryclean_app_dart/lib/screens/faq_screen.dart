import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:url_launcher/url_launcher.dart';

void _faqBack(BuildContext context) {
  if (Navigator.of(context).canPop()) {
    Navigator.of(context).pop();
  } else {
    Navigator.of(context).pushReplacementNamed('/more');
  }
}

/// Help & FAQ Screen matching Help.html mockup.
class FAQScreen extends StatefulWidget {
  const FAQScreen({super.key});

  @override
  State<FAQScreen> createState() => _FAQScreenState();
}

class _FAQScreenState extends State<FAQScreen> {
  final TextEditingController _search = TextEditingController();
  String _query = '';
  String _selectedCategory = 'All';
  int? _openIndex;

  // Category styling data
  static const Map<String, _CatMeta> _categories = {
    'All': _CatMeta('All', Color(0xFF1553D6), Color(0xFF4F95FF), Color(0xFFE1ECFF)),
    'Getting started': _CatMeta('Getting started', Color(0xFF1553D6), Color(0xFF4F95FF), Color(0xFFE1ECFF)),
    'Orders': _CatMeta('Orders', Color(0xFF4338CA), Color(0xFF8B5CF6), Color(0xFFE9E2FF)),
    'Payment': _CatMeta('Payment', Color(0xFFF26B00), Color(0xFFFFC53D), Color(0xFFFFEBB8)),
    'Service': _CatMeta('Service', Color(0xFF0B8F7A), Color(0xFF34D9AE), Color(0xFFD9F6EC)),
    'Delivery': _CatMeta('Delivery', Color(0xFF0A7BBF), Color(0xFF38B6FF), Color(0xFFDDF1FF)),
    'Account': _CatMeta('Account', Color(0xFFD92D62), Color(0xFFFF8AA5), Color(0xFFFFE1E8)),
  };

  final List<_FaqItem> _faqList = const [
    _FaqItem(
      category: 'Getting started',
      question: 'Can you clean my item?',
      answer: 'We clean all types of garments, plus duvets, bedding and household items. Not sure about something? Call or email us before you book.',
    ),
    _FaqItem(
      category: 'Getting started',
      question: 'How do I place an order?',
      answer: 'Tap Book now in the bottom bar, add your items, choose collection and delivery, then pay now or pay later.',
    ),
    _FaqItem(
      category: 'Orders',
      question: 'What are order statuses?',
      answer: 'Your order goes through clear stages: Pending confirmation, Items collected, Cleaning in progress, Quality check, Out for delivery, and Delivered.',
    ),
    _FaqItem(
      category: 'Payment',
      question: 'How do prepaid packs work?',
      answer: 'Prepaid packs let you buy cleaning credit in advance at a discount. Credits are automatically applied to your orders when available.',
    ),
    _FaqItem(
      category: 'Service',
      question: 'How to prepare?',
      answer: 'Pack one service per bag (e.g. Wash & Iron in one bag, Dry Clean in another). Tag each bag with the requested service, and have them ready for our driver.',
    ),
    _FaqItem(
      category: 'Payment',
      question: 'Pricing and payment',
      answer: 'Our pricing is clear and competitive. We accept all major cards (Visa, Mastercard, Amex). Invoices are sent via email after item processing.',
    ),
    _FaqItem(
      category: 'Payment',
      question: 'How is final price calculated?',
      answer: 'The price estimated during booking is a guide. The final price reflects actual count, weight, or complexity of items confirmed at our facility.',
    ),
    _FaqItem(
      category: 'Orders',
      question: 'How can I track my order?',
      answer: 'Open More, then Orders to follow your active orders in real time with driver status and estimated arrival times.',
    ),
    _FaqItem(
      category: 'Service',
      question: 'What services do you offer?',
      answer: 'Dry cleaning for all garments, laundry and ironing, duvet and bedding cleaning, household item cleaning, and collection and delivery.',
    ),
    _FaqItem(
      category: 'Account',
      question: 'How do I manage my account?',
      answer: 'Open More and tap your profile card to update your address and contact details, view prepaid credits, log out, or delete your account.',
    ),
    _FaqItem(
      category: 'Service',
      question: 'Where is DryClean Plus available?',
      answer: 'We currently serve Nottingham, Newark, and surrounding East Midlands areas. Check the service area map for full details.',
      isMap: true,
    ),
    _FaqItem(
      category: 'Delivery',
      question: 'What are your delivery times?',
      answer: 'We offer multiple 30-minute time slots throughout the day for collection and delivery, Monday through Saturday.',
    ),
    _FaqItem(
      category: 'Orders',
      question: 'How do I cancel or modify an order?',
      answer: 'You can cancel or modify your order free of charge up to 2 hours before your scheduled collection time directly in the app or by calling us.',
    ),
  ];

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  List<_FaqItem> get _filteredList {
    return _faqList.where((item) {
      final matchesCat = _selectedCategory == 'All' || item.category == _selectedCategory;
      if (!matchesCat) return false;
      if (_query.isEmpty) return true;
      final q = _query.toLowerCase();
      return item.question.toLowerCase().contains(q) || item.answer.toLowerCase().contains(q);
    }).toList();
  }

  Future<void> _launchUrl(String url) async {
    final uri = Uri.parse(url);
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri);
    }
  }

  @override
  Widget build(BuildContext context) {
    final visibleItems = _filteredList;

    return Scaffold(
      backgroundColor: const Color(0xFF1245B5),
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              Color(0xFF3282F8),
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
              right: -140,
              top: -120,
              child: Container(
                width: 340,
                height: 340,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: Colors.white.withValues(alpha: 0.07),
                ),
              ),
            ),
            Positioned(
              left: -200,
              top: 500,
              child: Container(
                width: 400,
                height: 400,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: Colors.white.withValues(alpha: 0.05),
                ),
              ),
            ),

            SafeArea(
              bottom: false,
              child: Column(
                children: [
                  // Sticky Header
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        // Glass back button
                        GestureDetector(
                          onTap: () => _faqBack(context),
                          child: Container(
                            width: 38,
                            height: 38,
                            decoration: BoxDecoration(
                              shape: BoxShape.circle,
                              color: Colors.white.withValues(alpha: 0.2),
                              border: Border.all(
                                color: Colors.white.withValues(alpha: 0.28),
                                width: 1.5,
                              ),
                            ),
                            child: const Center(
                              child: Icon(
                                Icons.arrow_back_ios_new_rounded,
                                color: Colors.white,
                                size: 16,
                              ),
                            ),
                          ),
                        ),
                        Text(
                          'Help & FAQ',
                          style: GoogleFonts.plusJakartaSans(
                            fontSize: 17,
                            fontWeight: FontWeight.w800,
                            color: Colors.white,
                          ),
                        ),
                        const SizedBox(width: 38),
                      ],
                    ),
                  ),

                  // Main Scrollable Area
                  Expanded(
                    child: SingleChildScrollView(
                      physics: const BouncingScrollPhysics(parent: AlwaysScrollableScrollPhysics()),
                      padding: const EdgeInsets.fromLTRB(16, 8, 16, 40),
                      child: Center(
                        child: ConstrainedBox(
                          constraints: const BoxConstraints(maxWidth: 480),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.stretch,
                            children: [
                              // Hero Title & Subtitle
                              Text(
                                'How can we help?',
                                style: GoogleFonts.plusJakartaSans(
                                  fontSize: 27,
                                  fontWeight: FontWeight.w800,
                                  color: Colors.white,
                                  letterSpacing: -0.6,
                                ),
                              ),
                              const SizedBox(height: 4),
                              Text(
                                'Search or pick a topic below.',
                                style: GoogleFonts.plusJakartaSans(
                                  fontSize: 13.5,
                                  fontWeight: FontWeight.w600,
                                  color: const Color(0xFFDCE8FF),
                                ),
                              ),
                              const SizedBox(height: 14),

                              // Search Bar
                              Container(
                                height: 48,
                                decoration: BoxDecoration(
                                  color: Colors.white,
                                  borderRadius: BorderRadius.circular(18),
                                  boxShadow: [
                                    BoxShadow(
                                      color: const Color(0xFF02104C).withValues(alpha: 0.35),
                                      blurRadius: 22,
                                      offset: const Offset(0, 10),
                                    ),
                                  ],
                                ),
                                padding: const EdgeInsets.symmetric(horizontal: 14),
                                child: Row(
                                  children: [
                                    const Icon(
                                      Icons.search_rounded,
                                      color: Color(0xFF5B6B9A),
                                      size: 20,
                                    ),
                                    const SizedBox(width: 10),
                                    Expanded(
                                      child: TextField(
                                        controller: _search,
                                        style: GoogleFonts.plusJakartaSans(
                                          fontSize: 14.5,
                                          fontWeight: FontWeight.w600,
                                          color: const Color(0xFF0B1F5B),
                                        ),
                                        decoration: InputDecoration(
                                          border: InputBorder.none,
                                          hintText: 'Search questions',
                                          hintStyle: GoogleFonts.plusJakartaSans(
                                            fontSize: 14.5,
                                            fontWeight: FontWeight.w600,
                                            color: const Color(0xFF8A97BE),
                                          ),
                                        ),
                                        onChanged: (v) => setState(() => _query = v.trim()),
                                      ),
                                    ),
                                    if (_search.text.isNotEmpty)
                                      GestureDetector(
                                        onTap: () {
                                          _search.clear();
                                          setState(() => _query = '');
                                        },
                                        child: const Icon(
                                          Icons.close_rounded,
                                          color: Color(0xFF5B6B9A),
                                          size: 18,
                                        ),
                                      ),
                                  ],
                                ),
                              ),
                              const SizedBox(height: 14),

                              // Category Chips
                              SizedBox(
                                height: 36,
                                child: ListView(
                                  scrollDirection: Axis.horizontal,
                                  children: _categories.keys.map((catKey) {
                                    final isSel = _selectedCategory == catKey;
                                    return Padding(
                                      padding: const EdgeInsets.only(right: 8),
                                      child: GestureDetector(
                                        onTap: () => setState(() => _selectedCategory = catKey),
                                        child: AnimatedContainer(
                                          duration: const Duration(milliseconds: 180),
                                          padding: const EdgeInsets.symmetric(horizontal: 16),
                                          decoration: BoxDecoration(
                                            color: isSel ? Colors.white : Colors.white.withValues(alpha: 0.18),
                                            borderRadius: BorderRadius.circular(999),
                                            border: Border.all(
                                              color: isSel ? Colors.white : Colors.white.withValues(alpha: 0.26),
                                              width: 1.5,
                                            ),
                                            boxShadow: isSel
                                                ? [
                                                    BoxShadow(
                                                      color: const Color(0xFF02104C).withValues(alpha: 0.25),
                                                      blurRadius: 12,
                                                      offset: const Offset(0, 4),
                                                    ),
                                                  ]
                                                : null,
                                          ),
                                          child: Center(
                                            child: Text(
                                              catKey,
                                              style: GoogleFonts.plusJakartaSans(
                                                fontSize: 13,
                                                fontWeight: FontWeight.w700,
                                                color: isSel ? const Color(0xFF0B1F5B) : Colors.white,
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                    );
                                  }).toList(),
                                ),
                              ),
                              const SizedBox(height: 12),

                              // FAQ List Cards
                              if (visibleItems.isEmpty)
                                Padding(
                                  padding: const EdgeInsets.only(top: 40, bottom: 20),
                                  child: Column(
                                    children: [
                                      Text(
                                        'No questions found',
                                        style: GoogleFonts.plusJakartaSans(
                                          fontSize: 17,
                                          fontWeight: FontWeight.w800,
                                          color: Colors.white,
                                        ),
                                      ),
                                      const SizedBox(height: 4),
                                      Text(
                                        'Try a different word or topic.',
                                        style: GoogleFonts.plusJakartaSans(
                                          fontSize: 14,
                                          fontWeight: FontWeight.w600,
                                          color: const Color(0xFFDCE8FF),
                                        ),
                                      ),
                                    ],
                                  ),
                                )
                              else
                                ...List.generate(visibleItems.length, (i) {
                                  final item = visibleItems[i];
                                  final catMeta = _categories[item.category] ?? _categories['All']!;
                                  final isOpen = _openIndex == i;

                                  return Padding(
                                    padding: const EdgeInsets.only(bottom: 9),
                                    child: _buildFaqCard(
                                      item: item,
                                      catMeta: catMeta,
                                      isOpen: isOpen,
                                      onToggle: () {
                                        if (item.isMap) {
                                          _showCoverageDialog();
                                        } else {
                                          setState(() {
                                            _openIndex = isOpen ? null : i;
                                          });
                                        }
                                      },
                                    ),
                                  );
                                }),
                              const SizedBox(height: 14),

                              // "Still need help?" Help Card
                              _buildStillNeedHelpCard(),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  // ── FAQ Card with Category Color Stripe ────────────────────────────────────

  Widget _buildFaqCard({
    required _FaqItem item,
    required _CatMeta catMeta,
    required bool isOpen,
    required VoidCallback onToggle,
  }) {
    return GestureDetector(
      onTap: onToggle,
      child: Container(
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(22),
          boxShadow: [
            BoxShadow(
              color: const Color(0xFF02104C).withValues(alpha: 0.35),
              blurRadius: 22,
              offset: const Offset(0, 10),
            ),
          ],
        ),
        clipBehavior: Clip.antiAlias,
        child: Stack(
          children: [
            // Left 4px vertical colored stripe
            Positioned(
              left: 0,
              top: 14,
              bottom: 14,
              width: 4,
              child: Container(
                decoration: BoxDecoration(
                  gradient: LinearGradient(
                    colors: [catMeta.colorA, catMeta.colorB],
                    begin: Alignment.topCenter,
                    end: Alignment.bottomCenter,
                  ),
                  borderRadius: const BorderRadius.horizontal(right: Radius.circular(3)),
                ),
              ),
            ),

            Padding(
              padding: const EdgeInsets.fromLTRB(18, 12, 14, 12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              catMeta.label,
                              style: GoogleFonts.plusJakartaSans(
                                fontSize: 11.5,
                                fontWeight: FontWeight.w800,
                                color: catMeta.colorA,
                              ),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              item.question,
                              style: GoogleFonts.plusJakartaSans(
                                fontSize: 14.5,
                                fontWeight: FontWeight.w800,
                                color: const Color(0xFF0B1F5B),
                                height: 1.3,
                                letterSpacing: -0.1,
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 10),

                      // Circle chevron or map icon
                      Container(
                        width: 28,
                        height: 28,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: isOpen ? catMeta.colorA : catMeta.tint,
                        ),
                        child: Center(
                          child: Icon(
                            item.isMap
                                ? Icons.map_outlined
                                : (isOpen ? Icons.keyboard_arrow_up_rounded : Icons.keyboard_arrow_down_rounded),
                            size: 16,
                            color: isOpen ? Colors.white : catMeta.colorA,
                          ),
                        ),
                      ),
                    ],
                  ),
                  if (isOpen && !item.isMap) ...[
                    const SizedBox(height: 10),
                    Text(
                      item.answer,
                      style: GoogleFonts.plusJakartaSans(
                        fontSize: 13.5,
                        fontWeight: FontWeight.w500,
                        color: const Color(0xFF34457D),
                        height: 1.55,
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  // ── "Still need help?" Card ───────────────────────────────────────────────

  Widget _buildStillNeedHelpCard() {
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
          Row(
            children: [
              Container(
                width: 46,
                height: 46,
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(16),
                  gradient: const LinearGradient(
                    colors: [Color(0xFF1553D6), Color(0xFF4F95FF)],
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                  ),
                  boxShadow: [
                    BoxShadow(
                      color: const Color(0xFF1553D6).withValues(alpha: 0.4),
                      blurRadius: 14,
                      offset: const Offset(0, 6),
                    ),
                  ],
                ),
                child: const Center(
                  child: Icon(Icons.headset_mic_rounded, color: Colors.white, size: 23),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Still need help?',
                      style: GoogleFonts.plusJakartaSans(
                        fontSize: 17,
                        fontWeight: FontWeight.w800,
                        color: const Color(0xFF0B1F5B),
                        letterSpacing: -0.2,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      'Our team is happy to help.',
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
          ),
          const SizedBox(height: 14),

          // Two buttons in a grid: Email us & Call us
          Row(
            children: [
              // Email us button
              Expanded(
                child: GestureDetector(
                  onTap: () => _launchUrl('mailto:contact@drycleanplus.co.uk'),
                  child: Container(
                    height: 46,
                    decoration: BoxDecoration(
                      gradient: const LinearGradient(
                        colors: [Color(0xFF1553D6), Color(0xFF4F95FF)],
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                      ),
                      borderRadius: BorderRadius.circular(16),
                      boxShadow: [
                        BoxShadow(
                          color: const Color(0xFF1553D6).withValues(alpha: 0.35),
                          blurRadius: 12,
                          offset: const Offset(0, 6),
                        ),
                      ],
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        const Icon(Icons.mail_outline_rounded, size: 18, color: Colors.white),
                        const SizedBox(width: 8),
                        Text(
                          'Email us',
                          style: GoogleFonts.plusJakartaSans(
                            fontSize: 14.5,
                            fontWeight: FontWeight.w800,
                            color: Colors.white,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 10),

              // Call us button
              Expanded(
                child: GestureDetector(
                  onTap: () => _launchUrl('tel:01636918181'),
                  child: Container(
                    height: 46,
                    decoration: BoxDecoration(
                      gradient: const LinearGradient(
                        colors: [Color(0xFF4338CA), Color(0xFF8B5CF6)],
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                      ),
                      borderRadius: BorderRadius.circular(16),
                      boxShadow: [
                        BoxShadow(
                          color: const Color(0xFF4338CA).withValues(alpha: 0.35),
                          blurRadius: 12,
                          offset: const Offset(0, 6),
                        ),
                      ],
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        const Icon(Icons.phone_rounded, size: 18, color: Colors.white),
                        const SizedBox(width: 8),
                        Text(
                          'Call us',
                          style: GoogleFonts.plusJakartaSans(
                            fontSize: 14.5,
                            fontWeight: FontWeight.w800,
                            color: Colors.white,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  void _showCoverageDialog() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: Colors.white,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
        title: Text(
          'Service Coverage Area',
          style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.w800, color: const Color(0xFF0B1F5B)),
        ),
        content: Text(
          'We currently provide free collection & delivery across Nottingham, Newark, and surrounding East Midlands postcodes (NG24, NG23, NG1-NG16).\n\nMore areas are expanding soon!',
          style: GoogleFonts.plusJakartaSans(
            fontSize: 14,
            height: 1.5,
            color: const Color(0xFF34457D),
            fontWeight: FontWeight.w500,
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: Text(
              'OK',
              style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.w800, color: const Color(0xFF1553D6)),
            ),
          ),
        ],
      ),
    );
  }
}

class _CatMeta {
  final String label;
  final Color colorA;
  final Color colorB;
  final Color tint;

  const _CatMeta(this.label, this.colorA, this.colorB, this.tint);
}

class _FaqItem {
  final String category;
  final String question;
  final String answer;
  final bool isMap;

  const _FaqItem({
    required this.category,
    required this.question,
    required this.answer,
    this.isMap = false,
  });
}
