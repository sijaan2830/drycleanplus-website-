import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:intl/intl.dart';
import '../providers/firebase_admin_service.dart';
import '../widgets/responsive.dart';

// ─── Design Tokens ────────────────────────────────────────────────────────────

class _P {
  static const Color surface    = Color(0xFFF6F7FA);
  static const Color card       = Color(0xFFFFFFFF);
  static const Color border     = Color(0xFFE8EAF0);
  static const Color borderSoft = Color(0xFFF1F5F9);

  static const Color azure      = Color(0xFF2563EB);
  static const Color azureLight = Color(0xFFEFF4FF);
  static const Color azureMid   = Color(0xFFBFD4FE);
  
  static const Color emerald    = Color(0xFF059669);
  static const Color emeraldBg  = Color(0xFFECFDF5);
  
  static const Color rose       = Color(0xFFE11D48);
  static const Color roseBg     = Color(0xFFFFF1F2);
  
  static const Color amber      = Color(0xFFD97706);
  static const Color amberBg    = Color(0xFFFFFBEB);
  static const Color amberMid   = Color(0xFFFDE68A);

  static const Color violet     = Color(0xFF7C3AED);
  static const Color violetBg   = Color(0xFFF5F3FF);

  static const Color textPrimary   = Color(0xFF111827);
  static const Color textSecondary = Color(0xFF6B7280);
  static const Color textTertiary  = Color(0xFF9CA3AF);
  static const Color textMuted     = Color(0xFFCBD5E1);
}

class _T {
  static TextStyle display(double sz, {FontWeight w = FontWeight.w700, Color c = _P.textPrimary}) =>
      GoogleFonts.plusJakartaSans(fontSize: sz, fontWeight: w, color: c, letterSpacing: -0.4);

  static TextStyle body(double sz, {FontWeight w = FontWeight.w400, Color c = _P.textSecondary}) =>
      GoogleFonts.inter(fontSize: sz, fontWeight: w, color: c);

  static TextStyle label(double sz, {FontWeight w = FontWeight.w600, Color c = _P.textSecondary}) =>
      GoogleFonts.inter(fontSize: sz, fontWeight: w, color: c, letterSpacing: 0.2);
}

// ─── Notices Screen Realtime ──────────────────────────────────────────────────

class NoticesScreenRealtime extends StatefulWidget {
  const NoticesScreenRealtime({super.key});

  @override
  State<NoticesScreenRealtime> createState() => _NoticesScreenRealtimeState();
}

class _NoticesScreenRealtimeState extends State<NoticesScreenRealtime> {
  final FirebaseAdminService _adminService = FirebaseAdminService();
  String _filter = 'all'; // 'all' | 'active' | 'delay' | 'inactive'

  @override
  Widget build(BuildContext context) {
    final bool isMobile = Responsive.isMobile(context);

    return Scaffold(
      backgroundColor: _P.surface,
      body: StreamBuilder<List<Map<String, dynamic>>>(
        stream: _adminService.getNoticesStream(),
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator(color: _P.azure));
          }

          if (snapshot.hasError) {
            return Center(
              child: Text('Error loading notices: ${snapshot.error}', style: _T.body(14, c: _P.rose)),
            );
          }

          final allNotices = snapshot.data ?? [];

          final notices = allNotices.where((n) {
            final isActive = n['isActive'] == true;
            final type = n['type']?.toString().toLowerCase() ?? 'delay';
            if (_filter == 'active') return isActive;
            if (_filter == 'delay') return type == 'delay';
            if (_filter == 'inactive') return !isActive;
            return true;
          }).toList();

          return CustomScrollView(
            slivers: [
              // Top Header
              SliverToBoxAdapter(
                child: Padding(
                  padding: EdgeInsets.fromLTRB(
                    isMobile ? 16 : 28,
                    isMobile ? 20 : 28,
                    isMobile ? 16 : 28,
                    0,
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Top Row: Title & Action
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Row(
                                  children: [
                                    Container(
                                      padding: const EdgeInsets.all(8),
                                      decoration: BoxDecoration(
                                        color: _P.azureLight,
                                        borderRadius: BorderRadius.circular(10),
                                      ),
                                      child: const Icon(Icons.campaign_rounded, color: _P.azure, size: 22),
                                    ),
                                    const SizedBox(width: 12),
                                    Text('Notice Board & Delay Alerts', style: _T.display(isMobile ? 20 : 24)),
                                  ],
                                ),
                                const SizedBox(height: 6),
                                Text(
                                  'Broadcast real-time service notices, road delay warnings, and schedule updates to the website.',
                                  style: _T.body(isMobile ? 12 : 13),
                                ),
                              ],
                            ),
                          ),
                          ElevatedButton.icon(
                            onPressed: () => _showAddEditDialog(context),
                            icon: const Icon(Icons.add_rounded, size: 18),
                            label: Text(isMobile ? 'Post' : 'Post Notice', style: _T.label(13, c: Colors.white)),
                            style: ElevatedButton.styleFrom(
                              backgroundColor: _P.azure,
                              foregroundColor: Colors.white,
                              padding: EdgeInsets.symmetric(horizontal: isMobile ? 14 : 20, vertical: 12),
                              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                              elevation: 0,
                            ),
                          ),
                        ],
                      ),

                      const SizedBox(height: 20),

                      // Quick Preset Buttons
                      _buildPresetRow(context),

                      const SizedBox(height: 18),

                      // Filter Pills
                      _buildFilterRow(allNotices),

                      const SizedBox(height: 16),
                    ],
                  ),
                ),
              ),

              // Notices List or Empty State
              if (notices.isEmpty)
                SliverFillRemaining(
                  hasScrollBody: false,
                  child: Center(
                    child: Padding(
                      padding: const EdgeInsets.all(40),
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Icon(Icons.notifications_none_rounded, size: 48, color: _P.textTertiary),
                          const SizedBox(height: 12),
                          Text('No notices found', style: _T.display(16, c: _P.textSecondary)),
                          const SizedBox(height: 6),
                          Text(
                            _filter == 'active'
                                ? 'No active notice is currently visible on the website.'
                                : 'Post a delay alert or announcement to broadcast to website visitors.',
                            style: _T.body(13, c: _P.textTertiary),
                            textAlign: TextAlign.center,
                          ),
                        ],
                      ),
                    ),
                  ),
                )
              else
                SliverPadding(
                  padding: EdgeInsets.fromLTRB(
                    isMobile ? 16 : 28,
                    0,
                    isMobile ? 16 : 28,
                    32,
                  ),
                  sliver: SliverList(
                    delegate: SliverChildBuilderDelegate(
                      (context, index) => _buildNoticeCard(context, notices[index]),
                      childCount: notices.length,
                    ),
                  ),
                ),
            ],
          );
        },
      ),
    );
  }

  // ─── Filter Row ─────────────────────────────────────────────────────────────

  Widget _buildFilterRow(List<Map<String, dynamic>> allNotices) {
    final activeCount = allNotices.where((n) => n['isActive'] == true).length;
    final delayCount = allNotices.where((n) => n['type']?.toString().toLowerCase() == 'delay').length;

    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children: [
          _filterPill('all', 'All Notices (${allNotices.length})'),
          const SizedBox(width: 8),
          _filterPill('active', '🟢 Active on Website ($activeCount)'),
          const SizedBox(width: 8),
          _filterPill('delay', '⚠️ Delay Alerts ($delayCount)'),
          const SizedBox(width: 8),
          _filterPill('inactive', 'Inactive / History'),
        ],
      ),
    );
  }

  Widget _filterPill(String filterKey, String label) {
    final isSelected = _filter == filterKey;
    return InkWell(
      onTap: () => setState(() => _filter = filterKey),
      borderRadius: BorderRadius.circular(20),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 7),
        decoration: BoxDecoration(
          color: isSelected ? _P.azure : _P.card,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: isSelected ? _P.azure : _P.border),
        ),
        child: Text(
          label,
          style: _T.label(12, c: isSelected ? Colors.white : _P.textSecondary),
        ),
      ),
    );
  }

  // ─── Presets Row ────────────────────────────────────────────────────────────

  Widget _buildPresetRow(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: _P.card,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: _P.border),
      ),
      child: Wrap(
        spacing: 8,
        runSpacing: 8,
        crossAxisAlignment: WrapCrossAlignment.center,
        children: [
          Text('⚡ Quick Presets:', style: _T.label(12, c: _P.textPrimary)),
          ActionChip(
            label: Text('🌧️ Rain / Traffic Delay (+25m)', style: _T.body(11, c: _P.amber)),
            backgroundColor: _P.amberBg,
            side: const BorderSide(color: _P.amberMid),
            onPressed: () => _applyPreset(
              title: '⚠️ Heavy Rain & Traffic Collection Delay',
              type: 'delay',
              estimatedDelay: '+20 to +30 mins',
              affectedArea: 'West & Central London',
              message: 'Due to severe weather and localized road congestion, collection vans may arrive slightly delayed. Drivers are contacting affected customers directly.',
            ),
          ),
          ActionChip(
            label: Text('📅 Bank Holiday Schedule', style: _T.body(11, c: _P.violet)),
            backgroundColor: _P.violetBg,
            side: const BorderSide(color: Color(0xFFDDD6FE)),
            onPressed: () => _applyPreset(
              title: '🎉 Bank Holiday Collection Hours',
              type: 'holiday',
              estimatedDelay: 'Normal Service',
              affectedArea: 'All London Boroughs',
              message: 'Our electric collection vans remain operational during Bank Holiday. Please book your preferred slot via website or app.',
            ),
          ),
          ActionChip(
            label: Text('🚨 Route Roadblock Notice', style: _T.body(11, c: _P.rose)),
            backgroundColor: _P.roseBg,
            side: const BorderSide(color: Color(0xFFFECDD3)),
            onPressed: () => _applyPreset(
              title: '🚨 Road Closure Delay Notice',
              type: 'important',
              estimatedDelay: '+30 to +45 mins',
              affectedArea: 'East London / A12 Corridors',
              message: 'Emergency road maintenance has caused temporary diversions for our drivers. We appreciate your patience while we reach your doorstep.',
            ),
          ),
        ],
      ),
    );
  }

  void _applyPreset({
    required String title,
    required String type,
    required String estimatedDelay,
    required String affectedArea,
    required String message,
  }) {
    _showAddEditDialog(
      context,
      preset: {
        'title': title,
        'type': type,
        'estimatedDelay': estimatedDelay,
        'affectedArea': affectedArea,
        'message': message,
        'isActive': true,
        'showOnWebsite': true,
        'showAsPopup': true,
        'displayMode': 'both',
      },
    );
  }

  // ─── Notice Card ────────────────────────────────────────────────────────────

  Widget _buildNoticeCard(BuildContext context, Map<String, dynamic> notice) {
    final id = notice['id'] as String;
    final title = notice['title'] as String? ?? 'Untitled Notice';
    final message = notice['message'] as String? ?? '';
    final type = (notice['type'] as String? ?? 'delay').toLowerCase();
    final delay = notice['estimatedDelay'] as String? ?? '';
    final area = notice['affectedArea'] as String? ?? '';
    final isActive = notice['isActive'] == true;
    final createdAt = notice['createdAt'] as DateTime?;

    Color badgeColor = _P.amber;
    Color badgeBg = _P.amberBg;
    IconData typeIcon = Icons.warning_amber_rounded;
    String typeLabel = 'DELAY ALERT';

    if (type == 'important') {
      badgeColor = _P.rose;
      badgeBg = _P.roseBg;
      typeIcon = Icons.error_outline_rounded;
      typeLabel = 'URGENT NOTICE';
    } else if (type == 'holiday') {
      badgeColor = _P.violet;
      badgeBg = _P.violetBg;
      typeIcon = Icons.event_rounded;
      typeLabel = 'HOLIDAY SCHEDULE';
    } else if (type == 'info') {
      badgeColor = _P.azure;
      badgeBg = _P.azureLight;
      typeIcon = Icons.info_outline_rounded;
      typeLabel = 'SERVICE INFO';
    }

    return Container(
      margin: const EdgeInsets.only(bottom: 14),
      decoration: BoxDecoration(
        color: _P.card,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(
          color: isActive ? badgeColor.withOpacity(0.4) : _P.border,
          width: isActive ? 1.5 : 1,
        ),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.02),
            blurRadius: 8,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Row 1: Badges & Toggle
            Row(
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                // Type Badge
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: badgeBg,
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: badgeColor.withOpacity(0.3)),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(typeIcon, size: 14, color: badgeColor),
                      const SizedBox(width: 5),
                      Text(
                        typeLabel,
                        style: _T.label(11, c: badgeColor),
                      ),
                    ],
                  ),
                ),

                const SizedBox(width: 8),

                // Delay estimate badge
                if (delay.isNotEmpty)
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
                    decoration: BoxDecoration(
                      color: _P.surface,
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: _P.border),
                    ),
                    child: Text('⏱️ $delay', style: _T.label(11, c: _P.textPrimary)),
                  ),

                const SizedBox(width: 8),

                // Pop-up active badge
                if (notice['showAsPopup'] != false && notice['displayMode'] != 'banner_only')
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                    decoration: BoxDecoration(
                      color: _P.azureLight,
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: _P.azureMid),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        const Icon(Icons.open_in_browser_rounded, size: 12, color: _P.azure),
                        const SizedBox(width: 4),
                        Text('Pop-up On', style: _T.label(10, c: _P.azure)),
                      ],
                    ),
                  ),

                const Spacer(),

                // Active on website toggle
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text(
                      isActive ? 'Live on Website' : 'Inactive',
                      style: _T.label(12, c: isActive ? _P.emerald : _P.textTertiary),
                    ),
                    const SizedBox(width: 6),
                    Transform.scale(
                      scale: 0.85,
                      child: Switch(
                        value: isActive,
                        activeColor: _P.emerald,
                        onChanged: (val) => _adminService.toggleNoticeActive(id, val),
                      ),
                    ),
                  ],
                ),
              ],
            ),

            const SizedBox(height: 12),

            // Title
            Text(title, style: _T.display(16)),

            const SizedBox(height: 6),

            // Message
            Text(message, style: _T.body(13, c: _P.textSecondary)),

            const SizedBox(height: 12),

            // Affected area & date footer
            Wrap(
              spacing: 12,
              runSpacing: 6,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                if (area.isNotEmpty)
                  Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(Icons.location_on_outlined, size: 14, color: _P.textTertiary),
                      const SizedBox(width: 4),
                      Text(area, style: _T.body(12, c: _P.textSecondary)),
                    ],
                  ),
                if (createdAt != null)
                  Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(Icons.access_time_rounded, size: 14, color: _P.textTertiary),
                      const SizedBox(width: 4),
                      Text(
                        DateFormat('d MMM, h:mm a').format(createdAt),
                        style: _T.body(11, c: _P.textTertiary),
                      ),
                    ],
                  ),
              ],
            ),

            const Divider(height: 24, color: _P.borderSoft),

            // Action Buttons
            Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                TextButton.icon(
                  onPressed: () => _showAddEditDialog(context, existingNotice: notice),
                  icon: const Icon(Icons.edit_outlined, size: 15, color: _P.azure),
                  label: Text('Edit', style: _T.label(12, c: _P.azure)),
                  style: TextButton.styleFrom(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                  ),
                ),
                const SizedBox(width: 8),
                TextButton.icon(
                  onPressed: () => _confirmDelete(context, id, title),
                  icon: const Icon(Icons.delete_outline_rounded, size: 15, color: _P.rose),
                  label: Text('Delete', style: _T.label(12, c: _P.rose)),
                  style: TextButton.styleFrom(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  // ─── Delete Confirmation ────────────────────────────────────────────────────

  void _confirmDelete(BuildContext context, String id, String title) {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        title: Text('Delete Notice?', style: _T.display(18)),
        content: Text('Are you sure you want to delete "$title"? It will be removed from the website immediately.', style: _T.body(14)),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: Text('Cancel', style: _T.label(14, c: _P.textSecondary)),
          ),
          ElevatedButton(
            onPressed: () {
              Navigator.pop(ctx);
              _adminService.deleteNotice(id);
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Notice deleted successfully')),
              );
            },
            style: ElevatedButton.styleFrom(backgroundColor: _P.rose, elevation: 0),
            child: const Text('Delete', style: TextStyle(color: Colors.white)),
          ),
        ],
      ),
    );
  }

  // ─── Add / Edit Dialog ──────────────────────────────────────────────────────

  void _showAddEditDialog(BuildContext context, {Map<String, dynamic>? existingNotice, Map<String, dynamic>? preset}) {
    final data = existingNotice ?? preset ?? {};
    final isEditing = existingNotice != null;

    final titleController = TextEditingController(text: data['title'] ?? '');
    final messageController = TextEditingController(text: data['message'] ?? '');
    final delayController = TextEditingController(text: data['estimatedDelay'] ?? '');
    final areaController = TextEditingController(text: data['affectedArea'] ?? 'All London Areas');
    
    String selectedType = data['type'] ?? 'delay';
    bool isActive = data['isActive'] ?? true;
    bool showOnWebsite = data['showOnWebsite'] ?? true;
    bool showAsPopup = data['showAsPopup'] ?? true;
    String displayMode = data['displayMode'] ?? 'both';

    showDialog(
      context: context,
      builder: (ctx) => StatefulBuilder(
        builder: (context, setDlgState) {
          return Dialog(
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
            child: Container(
              width: 580,
              padding: const EdgeInsets.all(24),
              child: SingleChildScrollView(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    // Header
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          isEditing ? 'Edit Notice' : 'Post New Notice',
                          style: _T.display(20),
                        ),
                        IconButton(
                          icon: const Icon(Icons.close_rounded),
                          onPressed: () => Navigator.pop(ctx),
                        ),
                      ],
                    ),
                    const SizedBox(height: 18),

                    // Type Selector
                    Text('Notice Type', style: _T.label(12, c: _P.textPrimary)),
                    const SizedBox(height: 8),
                    Wrap(
                      spacing: 8,
                      children: [
                        _typeChoice(setDlgState, selectedType, 'delay', '⚠️ Road / Weather Delay', _P.amber),
                        _typeChoice(setDlgState, selectedType, 'important', '🚨 Urgent Notice', _P.rose),
                        _typeChoice(setDlgState, selectedType, 'holiday', '📅 Holiday Hours', _P.violet),
                        _typeChoice(setDlgState, selectedType, 'info', 'ℹ️ Service Info', _P.azure),
                      ],
                    ),

                    const SizedBox(height: 16),

                    // Title
                    Text('Notice Title', style: _T.label(12, c: _P.textPrimary)),
                    const SizedBox(height: 6),
                    TextField(
                      controller: titleController,
                      decoration: InputDecoration(
                        hintText: 'e.g. ⚠️ Traffic Delay on West London Collections',
                        border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                        contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                      ),
                    ),

                    const SizedBox(height: 14),

                    // Delay & Area row
                    Row(
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('Estimated Delay (Optional)', style: _T.label(12, c: _P.textPrimary)),
                              const SizedBox(height: 6),
                              TextField(
                                controller: delayController,
                                decoration: InputDecoration(
                                  hintText: 'e.g. +20 to +30 mins',
                                  border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                                  contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                                ),
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('Affected Area', style: _T.label(12, c: _P.textPrimary)),
                              const SizedBox(height: 6),
                              TextField(
                                controller: areaController,
                                decoration: InputDecoration(
                                  hintText: 'e.g. West London, W3, W12',
                                  border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                                  contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),

                    const SizedBox(height: 14),

                    // Message
                    Text('Detailed Message', style: _T.label(12, c: _P.textPrimary)),
                    const SizedBox(height: 6),
                    TextField(
                      controller: messageController,
                      maxLines: 4,
                      decoration: InputDecoration(
                        hintText: 'Provide details for website customers, e.g. apology, explanation, driver contact assurance...',
                        border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                        contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                      ),
                    ),

                    const SizedBox(height: 16),

                    // Switches
                    SwitchListTile(
                      title: Text('Publish Immediately on Website', style: _T.label(13, c: _P.textPrimary)),
                      subtitle: Text('Notice will appear live on the website.', style: _T.body(11)),
                      value: isActive,
                      activeColor: _P.emerald,
                      contentPadding: EdgeInsets.zero,
                      onChanged: (val) => setDlgState(() => isActive = val),
                    ),

                    const SizedBox(height: 8),

                    // Welcome Pop-up Switch
                    SwitchListTile(
                      title: Row(
                        children: [
                          const Icon(Icons.open_in_browser_rounded, size: 16, color: _P.azure),
                          const SizedBox(width: 8),
                          Text('Show Welcome Pop-up to Visitors', style: _T.label(13, c: _P.textPrimary)),
                        ],
                      ),
                      subtitle: Text('Shows a branded DryClean Plus dialog when visitors land on the website.', style: _T.body(11)),
                      value: showAsPopup,
                      activeColor: _P.azure,
                      contentPadding: EdgeInsets.zero,
                      onChanged: (val) => setDlgState(() => showAsPopup = val),
                    ),

                    const SizedBox(height: 12),

                    // Display Style Choice
                    Text('Display Style', style: _T.label(12, c: _P.textPrimary)),
                    const SizedBox(height: 6),
                    Wrap(
                      spacing: 8,
                      children: [
                        ChoiceChip(
                          label: Text('🌐 Both Banner & Pop-up (Recommended)', style: _T.label(11, c: displayMode == 'both' ? Colors.white : _P.textPrimary)),
                          selected: displayMode == 'both',
                          selectedColor: _P.azure,
                          backgroundColor: _P.surface,
                          onSelected: (val) {
                            if (val) setDlgState(() { displayMode = 'both'; showAsPopup = true; });
                          },
                        ),
                        ChoiceChip(
                          label: Text('📢 Top Banner Only', style: _T.label(11, c: displayMode == 'banner_only' ? Colors.white : _P.textPrimary)),
                          selected: displayMode == 'banner_only',
                          selectedColor: _P.azure,
                          backgroundColor: _P.surface,
                          onSelected: (val) {
                            if (val) setDlgState(() { displayMode = 'banner_only'; showAsPopup = false; });
                          },
                        ),
                        ChoiceChip(
                          label: Text('💬 Pop-up Only', style: _T.label(11, c: displayMode == 'popup_only' ? Colors.white : _P.textPrimary)),
                          selected: displayMode == 'popup_only',
                          selectedColor: _P.azure,
                          backgroundColor: _P.surface,
                          onSelected: (val) {
                            if (val) setDlgState(() { displayMode = 'popup_only'; showAsPopup = true; });
                          },
                        ),
                      ],
                    ),

                    const SizedBox(height: 16),

                    // Actions
                    Row(
                      mainAxisAlignment: MainAxisAlignment.end,
                      children: [
                        TextButton(
                          onPressed: () => Navigator.pop(ctx),
                          child: Text('Cancel', style: _T.label(14, c: _P.textSecondary)),
                        ),
                        const SizedBox(width: 12),
                        ElevatedButton(
                          onPressed: () async {
                            final title = titleController.text.trim();
                            if (title.isEmpty) {
                              ScaffoldMessenger.of(context).showSnackBar(
                                const SnackBar(content: Text('Please enter a notice title')),
                              );
                              return;
                            }

                            final payload = {
                              'title': title,
                              'message': messageController.text.trim(),
                              'type': selectedType,
                              'estimatedDelay': delayController.text.trim(),
                              'affectedArea': areaController.text.trim(),
                              'showOnWebsite': showOnWebsite,
                              'showAsPopup': showAsPopup,
                              'displayMode': displayMode,
                              'isActive': isActive,
                            };

                            Navigator.pop(ctx);

                            if (isEditing) {
                              await _adminService.updateNotice(data['id'], payload);
                              ScaffoldMessenger.of(context).showSnackBar(
                                const SnackBar(content: Text('Notice updated successfully')),
                              );
                            } else {
                              await _adminService.addNotice(payload);
                              ScaffoldMessenger.of(context).showSnackBar(
                                const SnackBar(content: Text('Notice published to website!')),
                              );
                            }
                          },
                          style: ElevatedButton.styleFrom(
                            backgroundColor: _P.azure,
                            foregroundColor: Colors.white,
                            padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 12),
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                            elevation: 0,
                          ),
                          child: Text(isEditing ? 'Save Changes' : 'Publish Notice', style: const TextStyle(fontWeight: FontWeight.bold)),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          );
        },
      ),
    );
  }

  Widget _typeChoice(StateSetter setDlgState, String currentType, String value, String label, Color color) {
    final isSelected = currentType == value;
    return ChoiceChip(
      label: Text(label, style: _T.label(12, c: isSelected ? Colors.white : _P.textPrimary)),
      selected: isSelected,
      selectedColor: color,
      backgroundColor: _P.surface,
      onSelected: (val) {
        if (val) setDlgState(() {});
      },
    );
  }
}
