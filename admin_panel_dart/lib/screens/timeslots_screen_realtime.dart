import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';
import 'package:google_fonts/google_fonts.dart';
import '../providers/firebase_admin_service.dart';

// ─── Design Tokens ────────────────────────────────────────────────────────────

class _P {
  static const Color canvas      = Color(0xFFF4F6FA);
  static const Color card        = Color(0xFFFFFFFF);
  static const Color navy        = Color(0xFF0F172A);
  static const Color azure       = Color(0xFF2563EB);
  static const Color azureSoft   = Color(0xFFEFF4FF);
  static const Color azureMid    = Color(0xFFBFD4FE);
  static const Color teal        = Color(0xFF0D9488);
  static const Color tealSoft    = Color(0xFFF0FDFA);
  static const Color emerald     = Color(0xFF059669);
  static const Color emeraldSoft = Color(0xFFECFDF5);
  static const Color rose        = Color(0xFFE11D48);
  static const Color roseSoft    = Color(0xFFFFF1F2);
  static const Color amber       = Color(0xFFD97706);
  static const Color amberSoft   = Color(0xFFFFFBEB);
  static const Color border      = Color(0xFFE2E8F0);
  static const Color borderSoft  = Color(0xFFF1F5F9);
  static const Color textPrimary = Color(0xFF0F172A);
  static const Color textSub     = Color(0xFF64748B);
  static const Color textMuted   = Color(0xFF94A3B8);
}

class _T {
  static TextStyle display(double sz, {FontWeight w = FontWeight.w700, Color c = _P.textPrimary}) =>
      GoogleFonts.dmSans(fontSize: sz, fontWeight: w, color: c, letterSpacing: -0.3);

  static TextStyle body(double sz, {FontWeight w = FontWeight.w400, Color c = _P.textSub}) =>
      GoogleFonts.inter(fontSize: sz, fontWeight: w, color: c);

  static TextStyle label(double sz, {FontWeight w = FontWeight.w600, Color c = _P.textSub}) =>
      GoogleFonts.inter(fontSize: sz, fontWeight: w, color: c);
}

// ─── Day ordering helper ──────────────────────────────────────────────────────

int _dayOrder(String day) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  final i = days.indexOf(day);
  return i >= 0 ? i : 7;
}

// ─── Screen ───────────────────────────────────────────────────────────────────

class TimeslotsScreenRealtime extends StatefulWidget {
  const TimeslotsScreenRealtime({super.key});

  @override
  State<TimeslotsScreenRealtime> createState() => _TimeslotsScreenRealtimeState();
}

class _TimeslotsScreenRealtimeState extends State<TimeslotsScreenRealtime>
    with SingleTickerProviderStateMixin {
  late TabController _tab;

  @override
  void initState() {
    super.initState();
    _tab = TabController(length: 2, vsync: this);
  }

  @override
  void dispose() {
    _tab.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _P.canvas,
      body: Column(
        children: [
          _buildHeader(),
          Expanded(
            child: TabBarView(
              controller: _tab,
              physics: const NeverScrollableScrollPhysics(),
              children: const [
                _SlotTabView(type: 'collection'),
                _SlotTabView(type: 'delivery'),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildHeader() {
    return Container(
      color: _P.card,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(24, 22, 24, 0),
            child: Row(
              children: [
                Container(
                  width: 40, height: 40,
                  decoration: BoxDecoration(color: _P.tealSoft, borderRadius: BorderRadius.circular(10)),
                  child: const Icon(Icons.schedule_rounded, color: _P.teal, size: 20),
                ),
                const SizedBox(width: 14),
                Text('Time Slots', style: _T.display(22)),
                const Spacer(),
                _LivePulse(),
              ],
            ),
          ),
          const SizedBox(height: 18),
          Container(
            decoration: const BoxDecoration(
              border: Border(bottom: BorderSide(color: _P.border)),
            ),
            child: TabBar(
              controller: _tab,
              indicatorColor: _P.azure,
              indicatorWeight: 2.5,
              labelPadding: const EdgeInsets.symmetric(horizontal: 24),
              tabs: [
                _StyledTab(label: 'Collection', icon: Icons.upload_rounded,   color: _P.teal),
                _StyledTab(label: 'Delivery',   icon: Icons.download_rounded, color: _P.azure),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// ─── Tab content ──────────────────────────────────────────────────────────────

class _SlotTabView extends StatelessWidget {
  final String type;
  const _SlotTabView({required this.type});

  Color    get _accent     => type == 'collection' ? _P.teal      : _P.azure;
  Color    get _accentSoft => type == 'collection' ? _P.tealSoft  : _P.azureSoft;
  IconData get _emptyIcon  => type == 'collection'
      ? Icons.calendar_month_outlined
      : Icons.local_shipping_outlined;

  Stream<List<Map<String, dynamic>>> _stream(BuildContext ctx) => type == 'collection'
      ? ctx.watch<FirebaseAdminService>().getCollectionTimeslotsStream()
      : ctx.watch<FirebaseAdminService>().getDeliveryTimeslotsStream();

  @override
  Widget build(BuildContext context) {
    return StreamBuilder<List<Map<String, dynamic>>>(
      stream: _stream(context),
      builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.waiting) {
          return Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const SizedBox(
                  width: 28, height: 28,
                  child: CircularProgressIndicator(strokeWidth: 2.5, color: _P.azure),
                ),
                const SizedBox(height: 14),
                Text('Loading slots…', style: _T.body(13)),
              ],
            ),
          );
        }

        if (snapshot.hasError) {
          return Center(child: _ErrorState(message: '${snapshot.error}'));
        }

        final slots = snapshot.data ?? [];
        final Map<String, List<Map<String, dynamic>>> grouped = {};
        for (var slot in slots) {
          final day = slot['dayName'] as String? ?? slot['day'] as String? ?? 'Unknown';
          grouped.putIfAbsent(day, () => []).add(slot);
        }

        final sortedDays = grouped.keys.toList()
          ..sort((a, b) => _dayOrder(a).compareTo(_dayOrder(b)));

        if (sortedDays.isEmpty) {
          return _EmptyState(icon: _emptyIcon, type: type);
        }

        return ListView.builder(
          padding: const EdgeInsets.fromLTRB(20, 20, 20, 40),
          itemCount: sortedDays.length,
          itemBuilder: (_, i) => _AnimatedDayCard(
            index: i,
            child: _DayCard(
              dayName:    sortedDays[i],
              slots:      grouped[sortedDays[i]]!,
              type:       type,
              accent:     _accent,
              accentSoft: _accentSoft,
            ),
          ),
        );
      },
    );
  }
}

// ─── Animated card wrapper ────────────────────────────────────────────────────

class _AnimatedDayCard extends StatefulWidget {
  final int    index;
  final Widget child;
  const _AnimatedDayCard({required this.index, required this.child});

  @override
  State<_AnimatedDayCard> createState() => _AnimatedDayCardState();
}

class _AnimatedDayCardState extends State<_AnimatedDayCard>
    with SingleTickerProviderStateMixin {
  late AnimationController _ctrl;
  late Animation<double>   _fade;
  late Animation<Offset>   _slide;

  @override
  void initState() {
    super.initState();
    _ctrl  = AnimationController(vsync: this, duration: const Duration(milliseconds: 320));
    _fade  = CurvedAnimation(parent: _ctrl, curve: Curves.easeOut);
    _slide = Tween(begin: const Offset(0, 0.03), end: Offset.zero)
        .animate(CurvedAnimation(parent: _ctrl, curve: Curves.easeOut));
    Future.delayed(Duration(milliseconds: 50 * widget.index), () {
      if (mounted) _ctrl.forward();
    });
  }

  @override
  void dispose() { _ctrl.dispose(); super.dispose(); }

  @override
  Widget build(BuildContext context) =>
      FadeTransition(opacity: _fade, child: SlideTransition(position: _slide, child: widget.child));
}

// ─── Day Card ─────────────────────────────────────────────────────────────────

class _DayCard extends StatefulWidget {
  final String dayName;
  final List<Map<String, dynamic>> slots;
  final String type;
  final Color  accent;
  final Color  accentSoft;

  const _DayCard({
    required this.dayName,
    required this.slots,
    required this.type,
    required this.accent,
    required this.accentSoft,
  });

  @override
  State<_DayCard> createState() => _DayCardState();
}

class _DayCardState extends State<_DayCard> with SingleTickerProviderStateMixin {
  bool _isDayOpen   = true;
  late Map<String, bool>   _slotStates;
  late Map<String, String> _startTimes;
  late Map<String, String> _endTimes;
  late Map<String, int>    _maxBookings;
  bool _hasChanges  = false;
  bool _isSaving    = false;
  bool _isCollapsed = false;

  late AnimationController _collapseCtrl;
  late Animation<double>   _collapseAnim;

  @override
  void initState() {
    super.initState();
    _collapseCtrl = AnimationController(vsync: this, duration: const Duration(milliseconds: 240));
    _collapseAnim = CurvedAnimation(parent: _collapseCtrl, curve: Curves.easeInOut);
    _collapseCtrl.value = 1.0;
    _initializeStates();
  }

  @override
  void dispose() {
    _collapseCtrl.dispose();
    super.dispose();
  }

  void _initializeStates() {
    _isDayOpen   = widget.slots.every((s) => s['isActive'] == true);
    _slotStates  = {};
    _startTimes  = {};
    _endTimes    = {};
    _maxBookings = {};
    for (var s in widget.slots) {
      final id = s['id'] as String;
      _slotStates[id]  = s['isActive']    as bool?   ?? true;
      _startTimes[id]  = s['startTime']   as String? ?? '';
      _endTimes[id]    = s['endTime']     as String? ?? '';
      _maxBookings[id] = s['maxBookings'] as int?    ?? 5;
    }
  }

  @override
  void didUpdateWidget(_DayCard old) {
    super.didUpdateWidget(old);
    if (old.slots != widget.slots && !_hasChanges) _initializeStates();
  }

  void _toggleCollapse() {
    setState(() => _isCollapsed = !_isCollapsed);
    _isCollapsed ? _collapseCtrl.reverse() : _collapseCtrl.forward();
  }

  void _toggleDay(bool value) {
    setState(() {
      _isDayOpen  = value;
      _hasChanges = true;
      for (var s in widget.slots) _slotStates[s['id'] as String] = value;
    });
    _updateDayOpenStatus(value);
  }

  Future<void> _updateDayOpenStatus(bool isOpen) async {
    try {
      await context.read<FirebaseAdminService>().updateDayOpenStatus(
        widget.type, widget.dayName.toLowerCase(), isOpen,
      );
      if (mounted) _showSnack('${widget.dayName} ${isOpen ? "opened" : "closed"}', success: true);
    } catch (e) {
      if (mounted) _showSnack('Error: $e', success: false);
    }
  }

  void _toggleSlot(String id, bool value) {
    setState(() {
      _slotStates[id] = value;
      _hasChanges     = true;
      _isDayOpen      = _slotStates.values.every((v) => v);
    });
  }

  void _onTimeChanged(String id, String field, String value) {
    setState(() {
      _hasChanges = true;
      if (field == 'start') _startTimes[id] = value;
      else                  _endTimes[id]   = value;
    });
  }

  void _onMaxChanged(String id, int value) {
    setState(() {
      _maxBookings[id] = value;
      _hasChanges      = true;
    });
  }

  Future<void> _pickTime(String id, String field) async {
    final current = field == 'start' ? _startTimes[id] : _endTimes[id];
    TimeOfDay initial = TimeOfDay.now();
    if (current != null && current.isNotEmpty) {
      final parts = current.split(':');
      if (parts.length == 2) {
        initial = TimeOfDay(
          hour:   int.tryParse(parts[0]) ?? 0,
          minute: int.tryParse(parts[1]) ?? 0,
        );
      }
    }

    final picked = await showTimePicker(
      context: context,
      initialTime: initial,
      builder: (ctx, child) => Theme(
        data: Theme.of(ctx).copyWith(
          colorScheme: ColorScheme.light(
            primary:   widget.accent,
            onPrimary: Colors.white,
            surface:   _P.card,
          ),
        ),
        child: child!,
      ),
    );

    if (picked != null) {
      final formatted =
          '${picked.hour.toString().padLeft(2, '0')}:${picked.minute.toString().padLeft(2, '0')}';
      _onTimeChanged(id, field, formatted);
    }
  }

  Future<void> _saveChanges() async {
    setState(() => _isSaving = true);
    final service = context.read<FirebaseAdminService>();
    bool allOk = true;

    for (var slot in widget.slots) {
      final id = slot['id'] as String;
      try {
        await service.updateTimeSlot(
          widget.type,
          widget.dayName.toLowerCase(),
          id,
          {
            'isOpen':      _slotStates[id]  ?? true,
            'startTime':   _startTimes[id]  ?? slot['startTime'],
            'endTime':     _endTimes[id]    ?? slot['endTime'],
            'maxBookings': _maxBookings[id] ?? slot['maxBookings'] ?? 5,
          },
        );
      } catch (e) {
        allOk = false;
        debugPrint('Error updating slot $id: $e');
      }
    }

    if (mounted) {
      setState(() { _isSaving = false; _hasChanges = false; });
      _showSnack(
        allOk ? '${widget.dayName} slots saved' : 'Some slots failed to update',
        success: allOk,
      );
    }
  }

  void _showSnack(String msg, {required bool success}) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(
      content: Text(msg, style: _T.body(13, c: Colors.white)),
      backgroundColor: success ? _P.emerald : _P.rose,
      behavior: SnackBarBehavior.floating,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      duration: const Duration(seconds: 2),
    ));
  }

  @override
  Widget build(BuildContext context) {
    final total  = widget.slots.length;
    final active = _slotStates.values.where((v) => v).length;
    final pct    = total > 0 ? active / total : 0.0;

    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      decoration: BoxDecoration(
        color: _P.card,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: _P.border),
        boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 12, offset: const Offset(0, 3))],
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(16),
        child: Column(
          children: [
            // Accent bar
            Container(
              height: 3,
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  colors: [widget.accent, widget.accent.withOpacity(0.2)],
                ),
              ),
            ),

            // Day header
            InkWell(
              onTap: _toggleCollapse,
              child: Padding(
                padding: const EdgeInsets.fromLTRB(18, 14, 12, 14),
                child: Row(
                  children: [
                    Container(
                      width: 38, height: 38,
                      decoration: BoxDecoration(
                        color: widget.accentSoft,
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Center(
                        child: Text(
                          widget.dayName.substring(0, 2).toUpperCase(),
                          style: _T.label(12, c: widget.accent),
                        ),
                      ),
                    ),
                    const SizedBox(width: 14),

                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(widget.dayName, style: _T.display(15, w: FontWeight.w600)),
                          const SizedBox(height: 4),
                          Row(
                            children: [
                              Container(
                                width: 60, height: 4,
                                decoration: BoxDecoration(
                                  color: _P.borderSoft,
                                  borderRadius: BorderRadius.circular(4),
                                ),
                                child: FractionallySizedBox(
                                  alignment: Alignment.centerLeft,
                                  widthFactor: pct,
                                  child: Container(
                                    decoration: BoxDecoration(
                                      color: pct == 1.0 ? _P.emerald : pct > 0 ? widget.accent : _P.rose,
                                      borderRadius: BorderRadius.circular(4),
                                    ),
                                  ),
                                ),
                              ),
                              const SizedBox(width: 8),
                              Text('$active / $total active', style: _T.body(11)),
                            ],
                          ),
                        ],
                      ),
                    ),

                    Column(
                      children: [
                        Text('Day open', style: _T.body(10, c: _P.textMuted)),
                        Transform.scale(
                          scale: 0.85,
                          child: Switch(
                            value: _isDayOpen,
                            onChanged: _toggleDay,
                            activeColor: widget.accent,
                            materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(width: 4),

                    AnimatedRotation(
                      turns: _isCollapsed ? -0.25 : 0,
                      duration: const Duration(milliseconds: 220),
                      child: const Icon(Icons.keyboard_arrow_down_rounded, size: 20, color: _P.textMuted),
                    ),
                  ],
                ),
              ),
            ),

            // Collapsible slots
            SizeTransition(
              sizeFactor: _collapseAnim,
              child: Column(
                children: [
                  Divider(height: 1, color: _P.border),

                  // Column headers
                  Padding(
                    padding: const EdgeInsets.fromLTRB(18, 10, 18, 4),
                    child: Row(
                      children: [
                        Expanded(flex: 5, child: Text('TIME SLOT',
                            style: _T.label(10, c: _P.textMuted).copyWith(letterSpacing: 0.8))),
                        Expanded(flex: 3, child: Text('MAX SLOTS',
                            style: _T.label(10, c: _P.textMuted).copyWith(letterSpacing: 0.8))),
                        Expanded(flex: 2, child: Text('BOOKED',
                            style: _T.label(10, c: _P.textMuted).copyWith(letterSpacing: 0.8))),
                        Text('ON/OFF',
                            style: _T.label(10, c: _P.textMuted).copyWith(letterSpacing: 0.8)),
                        const SizedBox(width: 8),
                      ],
                    ),
                  ),

                  ListView.separated(
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    itemCount: widget.slots.length,
                    separatorBuilder: (_, __) =>
                        const Divider(height: 1, color: _P.borderSoft, indent: 18, endIndent: 18),
                    itemBuilder: (_, i) {
                      final slot = widget.slots[i];
                      final id   = slot['id'] as String;
                      return _EditableSlotRow(
                        slot:        slot,
                        isActive:    _slotStates[id]  ?? true,
                        startTime:   _startTimes[id]  ?? '',
                        endTime:     _endTimes[id]    ?? '',
                        maxBookings: _maxBookings[id] ?? 5,
                        accent:      widget.accent,
                        accentSoft:  widget.accentSoft,
                        onToggle:    (v) => _toggleSlot(id, v),
                        onPickStart: ()  => _pickTime(id, 'start'),
                        onPickEnd:   ()  => _pickTime(id, 'end'),
                        onMaxChanged:(v) => _onMaxChanged(id, v),
                      );
                    },
                  ),

                  // Save bar
                  AnimatedSwitcher(
                    duration: const Duration(milliseconds: 220),
                    child: _hasChanges
                        ? Container(
                            key: const ValueKey('save'),
                            padding: const EdgeInsets.fromLTRB(18, 12, 18, 14),
                            decoration: BoxDecoration(
                              color: _P.amberSoft,
                              border: Border(top: BorderSide(color: _P.amber.withOpacity(0.3))),
                            ),
                            child: Row(
                              children: [
                                const Icon(Icons.edit_note_rounded, size: 16, color: _P.amber),
                                const SizedBox(width: 8),
                                Text('Unsaved changes', style: _T.body(12, c: _P.amber)),
                                const Spacer(),
                                TextButton(
                                  onPressed: () => setState(() {
                                    _hasChanges = false;
                                    _initializeStates();
                                  }),
                                  child: Text('Discard', style: _T.label(12, c: _P.textSub)),
                                ),
                                const SizedBox(width: 8),
                                ElevatedButton.icon(
                                  onPressed: _isSaving ? null : _saveChanges,
                                  icon: _isSaving
                                      ? const SizedBox(width: 14, height: 14,
                                          child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                                      : const Icon(Icons.check_rounded, size: 15),
                                  label: Text(_isSaving ? 'Saving…' : 'Save',
                                      style: _T.label(13, c: Colors.white)),
                                  style: ElevatedButton.styleFrom(
                                    backgroundColor: widget.accent,
                                    foregroundColor: Colors.white,
                                    elevation: 0,
                                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                                  ),
                                ),
                              ],
                            ),
                          )
                        : const SizedBox.shrink(key: ValueKey('empty')),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// ─── Editable Slot Row ────────────────────────────────────────────────────────

class _EditableSlotRow extends StatelessWidget {
  final Map<String, dynamic> slot;
  final bool       isActive;
  final String     startTime;
  final String     endTime;
  final int        maxBookings;
  final Color      accent;
  final Color      accentSoft;
  final Function(bool) onToggle;
  final VoidCallback   onPickStart;
  final VoidCallback   onPickEnd;
  final Function(int)  onMaxChanged;

  const _EditableSlotRow({
    required this.slot,
    required this.isActive,
    required this.startTime,
    required this.endTime,
    required this.maxBookings,
    required this.accent,
    required this.accentSoft,
    required this.onToggle,
    required this.onPickStart,
    required this.onPickEnd,
    required this.onMaxChanged,
  });

  @override
  Widget build(BuildContext context) {
    final current = slot['currentBookings'] as int? ?? 0;
    final avail   = maxBookings - current;
    final pct     = maxBookings > 0 ? (current / maxBookings).clamp(0.0, 1.0) : 0.0;
    final Color bookingColor = avail <= 0 ? _P.rose : avail == 1 ? _P.amber : _P.emerald;

    return AnimatedContainer(
      duration: const Duration(milliseconds: 180),
      color: isActive ? Colors.transparent : _P.borderSoft.withOpacity(0.5),
      padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [

          // ── Time range (tappable pills) ───────────────────────────
          Expanded(
            flex: 5,
            child: Row(
              children: [
                Container(
                  width: 4, height: 32,
                  decoration: BoxDecoration(
                    color: isActive ? accent : _P.textMuted,
                    borderRadius: BorderRadius.circular(4),
                  ),
                ),
                const SizedBox(width: 10),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        _TimePill(
                          time:       startTime,
                          label:      'Start',
                          accent:     accent,
                          accentSoft: accentSoft,
                          isActive:   isActive,
                          onTap:      onPickStart,
                        ),
                        Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 5),
                          child: Text('–', style: _T.body(13, c: _P.textMuted)),
                        ),
                        _TimePill(
                          time:       endTime,
                          label:      'End',
                          accent:     accent,
                          accentSoft: accentSoft,
                          isActive:   isActive,
                          onTap:      onPickEnd,
                        ),
                      ],
                    ),
                    if (!isActive)
                      Padding(
                        padding: const EdgeInsets.only(top: 3),
                        child: Text('Closed', style: _T.body(10, c: _P.rose)),
                      ),
                  ],
                ),
              ],
            ),
          ),

          // ── Max bookings stepper ──────────────────────────────────
          Expanded(
            flex: 3,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.start,
              children: [
                _StepperBtn(
                  icon:  Icons.remove_rounded,
                  onTap: maxBookings > 1 ? () => onMaxChanged(maxBookings - 1) : null,
                ),
                const SizedBox(width: 6),
                SizedBox(
                  width: 30,
                  child: Text(
                    '$maxBookings',
                    textAlign: TextAlign.center,
                    style: _T.label(13, c: isActive ? _P.textPrimary : _P.textMuted),
                  ),
                ),
                const SizedBox(width: 6),
                _StepperBtn(
                  icon:  Icons.add_rounded,
                  onTap: () => onMaxChanged(maxBookings + 1),
                ),
              ],
            ),
          ),

          // ── Booked indicator ──────────────────────────────────────
          Expanded(
            flex: 2,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Icon(
                      avail > 0 ? Icons.event_available_rounded : Icons.event_busy_rounded,
                      size: 12, color: bookingColor,
                    ),
                    const SizedBox(width: 3),
                    Text('$current/$maxBookings', style: _T.label(11, c: bookingColor)),
                  ],
                ),
                const SizedBox(height: 4),
                ClipRRect(
                  borderRadius: BorderRadius.circular(3),
                  child: LinearProgressIndicator(
                    value: pct,
                    minHeight: 3,
                    backgroundColor: _P.borderSoft,
                    valueColor: AlwaysStoppedAnimation(bookingColor),
                  ),
                ),
              ],
            ),
          ),

          // ── Toggle ────────────────────────────────────────────────
          Transform.scale(
            scale: 0.85,
            child: Switch(
              value: isActive,
              onChanged: onToggle,
              activeColor: accent,
              materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
            ),
          ),
        ],
      ),
    );
  }
}

// ─── Time Pill ────────────────────────────────────────────────────────────────

class _TimePill extends StatelessWidget {
  final String       time;
  final String       label;
  final Color        accent;
  final Color        accentSoft;
  final bool         isActive;
  final VoidCallback onTap;

  const _TimePill({
    required this.time,
    required this.label,
    required this.accent,
    required this.accentSoft,
    required this.isActive,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Tooltip(
      message: 'Edit $label time',
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(8),
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 150),
          padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 5),
          decoration: BoxDecoration(
            color:        isActive ? accentSoft : _P.borderSoft,
            borderRadius: BorderRadius.circular(8),
            border:       Border.all(
              color: isActive ? accent.withOpacity(0.35) : _P.border,
            ),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(
                Icons.access_time_rounded,
                size: 11,
                color: isActive ? accent : _P.textMuted,
              ),
              const SizedBox(width: 4),
              Text(
                time.isEmpty ? '--:--' : time,
                style: _T.label(12, c: isActive ? accent : _P.textMuted),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

// ─── Stepper Button ───────────────────────────────────────────────────────────

class _StepperBtn extends StatelessWidget {
  final IconData      icon;
  final VoidCallback? onTap;

  const _StepperBtn({required this.icon, this.onTap});

  @override
  Widget build(BuildContext context) {
    final enabled = onTap != null;
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 150),
        width: 26, height: 26,
        decoration: BoxDecoration(
          color:        enabled ? _P.azureSoft : _P.borderSoft,
          borderRadius: BorderRadius.circular(7),
          border:       Border.all(color: enabled ? _P.azureMid : _P.border),
        ),
        child: Icon(icon, size: 14, color: enabled ? _P.azure : _P.textMuted),
      ),
    );
  }
}

// ─── Live Pulse ───────────────────────────────────────────────────────────────

class _LivePulse extends StatefulWidget {
  @override
  State<_LivePulse> createState() => _LivePulseState();
}

class _LivePulseState extends State<_LivePulse> with SingleTickerProviderStateMixin {
  late AnimationController _ctrl;
  late Animation<double>   _anim;

  @override
  void initState() {
    super.initState();
    _ctrl = AnimationController(vsync: this, duration: const Duration(seconds: 2))..repeat(reverse: true);
    _anim = Tween<double>(begin: 0.4, end: 1.0)
        .animate(CurvedAnimation(parent: _ctrl, curve: Curves.easeInOut));
  }

  @override
  void dispose() { _ctrl.dispose(); super.dispose(); }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _anim,
      builder: (_, __) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
        decoration: BoxDecoration(
          color:  _P.emeraldSoft,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: _P.emerald.withOpacity(0.3)),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              width: 7, height: 7,
              decoration: BoxDecoration(
                color: _P.emerald.withOpacity(_anim.value),
                shape: BoxShape.circle,
                boxShadow: [BoxShadow(color: _P.emerald.withOpacity(0.4 * _anim.value), blurRadius: 5)],
              ),
            ),
            const SizedBox(width: 6),
            Text('Live', style: _T.label(11, c: _P.emerald)),
          ],
        ),
      ),
    );
  }
}

// ─── Styled Tab ───────────────────────────────────────────────────────────────

class _StyledTab extends StatelessWidget {
  final String   label;
  final IconData icon;
  final Color    color;

  const _StyledTab({required this.label, required this.icon, required this.color});

  @override
  Widget build(BuildContext context) {
    return Tab(
      height: 44,
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 16),
          const SizedBox(width: 7),
          Text(label, style: _T.label(13)),
        ],
      ),
    );
  }
}

// ─── Empty State ──────────────────────────────────────────────────────────────

class _EmptyState extends StatelessWidget {
  final IconData icon;
  final String   type;
  const _EmptyState({required this.icon, required this.type});

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Container(
            width: 72, height: 72,
            decoration: BoxDecoration(color: _P.azureSoft, borderRadius: BorderRadius.circular(20)),
            child: Icon(icon, color: _P.azure, size: 32),
          ),
          const SizedBox(height: 16),
          Text('No $type slots', style: _T.display(18)),
          const SizedBox(height: 6),
          Text('Add slots from your Firestore console', style: _T.body(13)),
        ],
      ),
    );
  }
}

// ─── Error State ──────────────────────────────────────────────────────────────

class _ErrorState extends StatelessWidget {
  final String message;
  const _ErrorState({required this.message});

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Container(
        margin: const EdgeInsets.all(24),
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          color:  _P.roseSoft,
          borderRadius: BorderRadius.circular(14),
          border: Border.all(color: _P.rose.withOpacity(0.3)),
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.error_outline_rounded, color: _P.rose, size: 32),
            const SizedBox(height: 10),
            Text('Failed to load', style: _T.display(16, c: _P.rose)),
            const SizedBox(height: 6),
            Text(message, style: _T.body(12), textAlign: TextAlign.center),
          ],
        ),
      ),
    );
  }
}