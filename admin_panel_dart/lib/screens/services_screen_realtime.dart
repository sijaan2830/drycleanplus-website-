import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import 'dart:io';
import 'dart:convert';
import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_storage/firebase_storage.dart';
import 'dart:html' as html;
import 'dart:typed_data';
import 'package:flutter/foundation.dart' show kIsWeb;
import '../services/firebase_admin_service.dart';
import '../providers/firebase_auth_provider.dart';
import '../widgets/responsive.dart';

// ─── Design Tokens ────────────────────────────────────────────────────────────

class _Palette {
  // Brand
  static const Color ink        = Color(0xFF0D0F14);
  static const Color surface    = Color(0xFFF6F7FA);
  static const Color card       = Color(0xFFFFFFFF);
  static const Color border     = Color(0xFFE8EAF0);
  static const Color borderSoft = Color(0xFFF0F1F5);

  // Accent
  static const Color azure      = Color(0xFF2563EB);
  static const Color azureLight = Color(0xFFEFF4FF);
  static const Color azureMid   = Color(0xFFBFD4FE);
  static const Color emerald    = Color(0xFF059669);
  static const Color emeraldBg  = Color(0xFFECFDF5);
  static const Color rose       = Color(0xFFE11D48);
  static const Color roseBg     = Color(0xFFFFF1F2);
  static const Color amber      = Color(0xFFD97706);
  static const Color amberBg    = Color(0xFFFFFBEB);

  // Text
  static const Color textPrimary   = Color(0xFF111827);
  static const Color textSecondary = Color(0xFF6B7280);
  static const Color textTertiary  = Color(0xFF9CA3AF);
  static const Color textOnDark    = Color(0xFFFFFFFF);
}

class _Typography {
  static TextStyle display(double size, {FontWeight weight = FontWeight.w700, Color color = _Palette.textPrimary}) =>
      GoogleFonts.plusJakartaSans(fontSize: size, fontWeight: weight, color: color, letterSpacing: -0.5);

  static TextStyle body(double size, {FontWeight weight = FontWeight.w400, Color color = _Palette.textSecondary}) =>
      GoogleFonts.inter(fontSize: size, fontWeight: weight, color: color);

  static TextStyle label(double size, {FontWeight weight = FontWeight.w600, Color color = _Palette.textSecondary}) =>
      GoogleFonts.inter(fontSize: size, fontWeight: weight, color: color, letterSpacing: 0.2);
}

// ─── Screen ───────────────────────────────────────────────────────────────────

class ServicesScreenRealtime extends StatefulWidget {
  const ServicesScreenRealtime({super.key});

  @override
  State<ServicesScreenRealtime> createState() => _ServicesScreenRealtimeState();
}

class _ServicesScreenRealtimeState extends State<ServicesScreenRealtime>
    with SingleTickerProviderStateMixin {
  final FirebaseAdminService _adminService = FirebaseAdminService();
  List<Map<String, dynamic>> _services = [];
  bool _isLoading = true;
  String _searchQuery = '';
  AnimationController? _fadeController;
  Animation<double>? _fadeAnimation;

  @override
  void initState() {
    super.initState();
    _fadeController = AnimationController(vsync: this, duration: const Duration(milliseconds: 400));
    _fadeAnimation = CurvedAnimation(parent: _fadeController!, curve: Curves.easeOut);
    _loadServices();
  }

  @override
  void dispose() {
    _fadeController?.dispose();
    super.dispose();
  }

  void _loadServices() {
    _adminService.getServicesStream().listen((services) {
      if (mounted) {
        setState(() {
          _services = services;
          _isLoading = false;
        });
        _fadeController?.forward(from: 0);
      }
    });
  }

  List<Map<String, dynamic>> get _filteredServices {
    if (_searchQuery.isEmpty) return _services;
    return _services.where((s) {
      return (s['name']?.toString().toLowerCase() ?? '').contains(_searchQuery.toLowerCase());
    }).toList();
  }

  @override
  Widget build(BuildContext context) {
    final bool isMobile = Responsive.isMobile(context);
    final bool isTablet = Responsive.isTablet(context);

    return Scaffold(
      backgroundColor: _Palette.surface,
      body: Padding(
        padding: EdgeInsets.symmetric(
          horizontal: isMobile ? 16 : 32,
          vertical: isMobile ? 20 : 32,
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            _buildTopBar(isMobile),
            const SizedBox(height: 28),
            _buildSearchBar(isMobile),
            const SizedBox(height: 28),
            Expanded(child: _buildContent(isMobile, isTablet)),
          ],
        ),
      ),
    );
  }

  // ── Top Bar ──────────────────────────────────────────────────────────────────

  Widget _buildTopBar(bool isMobile) {
    if (isMobile) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Services', style: _Typography.display(26)),
          const SizedBox(height: 4),
          Text(
            '${_services.length} services configured',
            style: _Typography.body(13),
          ),
          const SizedBox(height: 16),
          _AddButton(onPressed: _showAddServiceDialog, fullWidth: true),
        ],
      );
    }
    return Row(
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Services', style: _Typography.display(28)),
            const SizedBox(height: 4),
            Text(
              '${_services.length} services configured',
              style: _Typography.body(13),
            ),
          ],
        ),
        const Spacer(),
        _AddButton(onPressed: _showAddServiceDialog),
      ],
    );
  }

  // ── Search Bar ───────────────────────────────────────────────────────────────

  Widget _buildSearchBar(bool isMobile) {
    return SizedBox(
      width: isMobile ? double.infinity : 320,
      height: 44,
      child: TextField(
        onChanged: (v) => setState(() => _searchQuery = v),
        style: _Typography.body(14, color: _Palette.textPrimary),
        decoration: InputDecoration(
          hintText: 'Search services…',
          hintStyle: _Typography.body(14),
          prefixIcon: const Icon(Icons.search_rounded, size: 20, color: _Palette.textTertiary),
          filled: true,
          fillColor: _Palette.card,
          contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: const BorderSide(color: _Palette.border),
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: const BorderSide(color: _Palette.border),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: const BorderSide(color: _Palette.azure, width: 1.5),
          ),
        ),
      ),
    );
  }

  // ── Content ──────────────────────────────────────────────────────────────────

  Widget _buildContent(bool isMobile, bool isTablet) {
    if (_isLoading) {
      return const Center(
        child: CircularProgressIndicator(color: _Palette.azure, strokeWidth: 2),
      );
    }

    if (_filteredServices.isEmpty) {
      return Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              width: 80,
              height: 80,
              decoration: BoxDecoration(
                color: _Palette.azureLight,
                borderRadius: BorderRadius.circular(20),
              ),
              child: const Icon(Icons.inventory_2_outlined, size: 36, color: _Palette.azure),
            ),
            const SizedBox(height: 20),
            Text('No services found', style: _Typography.display(18, weight: FontWeight.w600)),
            const SizedBox(height: 8),
            Text(
              _searchQuery.isEmpty ? 'Add your first service to get started.' : 'Try a different search term.',
              style: _Typography.body(14),
            ),
          ],
        ),
      );
    }

    return FadeTransition(
      opacity: _fadeAnimation ?? const AlwaysStoppedAnimation(1.0),
      child: GridView.builder(
        gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: isMobile ? 1 : (isTablet ? 2 : 3),
          crossAxisSpacing: 20,
          mainAxisSpacing: 20,
          childAspectRatio: 0.82,
        ),
        itemCount: _filteredServices.length,
        itemBuilder: (_, i) => _ServiceCard(
          service: _filteredServices[i],
          onEdit: () => _showEditServiceDialog(_filteredServices[i]),
          onDelete: () => _showDeleteServiceDialog(_filteredServices[i]),
          buildImage: _buildServiceImage,
        ),
      ),
    );
  }

  // ── Image helper ─────────────────────────────────────────────────────────────

  Widget _buildServiceImage(String name, String? imageUrl, bool isActive) {
    final placeholder = Icon(
      _getServiceIcon(name),
      color: isActive ? _Palette.azure : _Palette.textTertiary,
      size: 28,
    );

    if (imageUrl != null && imageUrl.isNotEmpty) {
      if (imageUrl.startsWith('data:image/')) {
        return Image.memory(
          _base64ToImage(imageUrl),
          width: 56, height: 56, fit: BoxFit.cover,
          errorBuilder: (_, __, ___) => placeholder,
        );
      }
      return Image.network(
        imageUrl,
        width: 56, height: 56, fit: BoxFit.cover,
        errorBuilder: (_, __, ___) => placeholder,
      );
    }

    return Image.asset(
      _getServiceImageAsset(name),
      width: 56, height: 56, fit: BoxFit.cover,
      errorBuilder: (_, __, ___) => placeholder,
    );
  }

  Uint8List _base64ToImage(String b64) => base64Decode(b64.split(',')[1]);

  String _getServiceImageAsset(String name) {
    switch (name.toLowerCase()) {
      case 'dry clean':           return 'assets/images/services/dry_cleaning.png';
      case 'laundry & ironing':   return 'assets/images/services/laundry_ironing.png';
      case 'duvets & bedding':    return 'assets/images/services/duvets_bedding.png';
      case 'household items':     return 'assets/images/services/household_items.png';
      default:                    return 'assets/images/services/dry_cleaning.png';
    }
  }

  IconData _getServiceIcon(String name) {
    switch (name.toLowerCase()) {
      case 'dry clean':          return Icons.local_laundry_service;
      case 'laundry & ironing':  return Icons.iron;
      case 'duvets & bedding':   return Icons.bed;
      case 'household items':    return Icons.home_outlined;
      case 'shoe care':          return Icons.workspaces_outlined;
      default:                   return Icons.category_outlined;
    }
  }

  // ── Delete ────────────────────────────────────────────────────────────────────

  void _showDeleteServiceDialog(Map<String, dynamic> service) {
    showDialog(
      context: context,
      builder: (_) => _DeleteDialog(
        serviceName: service['name'] ?? 'Unknown',
        onConfirm: () => _deleteService(service),
      ),
    );
  }

  Future<void> _deleteService(Map<String, dynamic> service) async {
    try {
      final id = service['id'] as String?;
      if (id == null || id.isEmpty) { _showErrorBar('Service ID not found'); return; }
      await _adminService.deleteService(id);
      if (mounted) _showSuccessBar('Service deleted successfully');
    } catch (e) {
      if (mounted) _showErrorBar('Failed to delete service: $e');
    }
  }

  void _showSuccessBar(String msg) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(
      content: Text(msg, style: _Typography.body(13, color: Colors.white)),
      backgroundColor: _Palette.emerald,
      behavior: SnackBarBehavior.floating,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
    ));
  }

  void _showErrorBar(String msg) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(
      content: Text(msg, style: _Typography.body(13, color: Colors.white)),
      backgroundColor: _Palette.rose,
      behavior: SnackBarBehavior.floating,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
    ));
  }

  // ── Add Dialog ────────────────────────────────────────────────────────────────

  void _showAddServiceDialog() {
    final bool isMobile = Responsive.isMobile(context);
    final nameController = TextEditingController();
    final descController = TextEditingController();

    List<Map<String, dynamic>> sections = [
      {'name': '', 'items': [{'name': '', 'price': ''}]}
    ];

    String? selectedImagePath;
    html.File? selectedFile;
    String? uploadedImageUrl;
    bool isUploading = false;
    final Map<String, TextEditingController> cache = {};

    showDialog(
      context: context,
      builder: (_) => _ServiceDialog(
        isMobile: isMobile,
        title: 'Add Service',
        subtitle: 'Fill in the details below to create a new service',
        submitLabel: 'Create Service',
        sections: sections,
        nameController: nameController,
        descController: descController,
        controllerCache: cache,
        uploadedImageUrl: uploadedImageUrl,
        selectedFile: selectedFile,
        selectedImagePath: selectedImagePath,
        base64ToImage: _base64ToImage,
        isUploading: isUploading,
        onSubmit: (setState, getState) async {
          if (nameController.text.trim().isEmpty) {
            _showErrorBar('Service name is required');
            return;
          }
          setState(() => isUploading = true);
          try {
            final imgUrl = await _processImage(
              getState().selectedFile,
              getState().selectedImagePath,
              getState().uploadedImageUrl,
            );
            final items = _flattenSections(getState().sections);
            await _adminService.createService({
              'name': nameController.text.trim(),
              'description': descController.text.trim(),
              'items': items,
              'isActive': true,
              'imageUrl': imgUrl,
              'order': 0,
            });
            if (mounted) Navigator.pop(context);
          } finally {
            if (mounted) setState(() => isUploading = false);
          }
        },
      ),
    );
  }

  // ── Edit Dialog ───────────────────────────────────────────────────────────────

  void _showEditServiceDialog(Map<String, dynamic> service) {
    final bool isMobile = Responsive.isMobile(context);
    final nameController = TextEditingController(text: service['name'] ?? '');
    final descController = TextEditingController(text: service['description'] ?? '');

    final Map<String, List<Map<String, dynamic>>> grouped = {};
    for (var item in (service['items'] as List? ?? [])) {
      final m = Map<String, dynamic>.from(item as Map);
      grouped.putIfAbsent(m['category']?.toString() ?? '', () => []).add(m);
    }

    List<Map<String, dynamic>> sections = grouped.entries.map<Map<String, dynamic>>((e) =>
        {'name': e.key, 'items': e.value}).toList();

    if (sections.isEmpty) sections.add({'name': '', 'items': [{'name': '', 'price': ''}]});

    sections.sort((a, b) {
      if ((a['name'] as String).isEmpty) return 1;
      if ((b['name'] as String).isEmpty) return -1;
      return (a['name'] as String).compareTo(b['name'] as String);
    });

    bool isUploading = false;
    String? uploadedImageUrl = service['imageUrl'];
    html.File? selectedFile;
    String? selectedImagePath;
    final Map<String, TextEditingController> cache = {};

    showDialog(
      context: context,
      builder: (_) => _ServiceDialog(
        isMobile: isMobile,
        title: 'Edit Service',
        subtitle: 'Modify name, description, or manage items',
        submitLabel: 'Update Service',
        sections: sections,
        nameController: nameController,
        descController: descController,
        controllerCache: cache,
        uploadedImageUrl: uploadedImageUrl,
        selectedFile: selectedFile,
        selectedImagePath: selectedImagePath,
        base64ToImage: _base64ToImage,
        isUploading: isUploading,
        onSubmit: (setState, getState) async {
          setState(() => isUploading = true);
          try {
            final imgUrl = await _processImage(
              getState().selectedFile,
              getState().selectedImagePath,
              getState().uploadedImageUrl,
            );
            final items = _flattenSections(getState().sections);
            await _adminService.updateService(service['id'], {
              'name': nameController.text.trim(),
              'description': descController.text.trim(),
              'items': items,
              'imageUrl': imgUrl,
            });
            if (mounted) Navigator.pop(context);
          } finally {
            if (mounted) setState(() => isUploading = false);
          }
        },
      ),
    );
  }

  // ── Helpers ───────────────────────────────────────────────────────────────────

  Future<String?> _processImage(html.File? webFile, String? nativePath, String? existing) async {
    if (kIsWeb && webFile != null) {
      final reader = html.FileReader();
      reader.readAsArrayBuffer(webFile);
      await reader.onLoadEnd.first;
      return 'data:image/jpeg;base64,${base64Encode(reader.result as Uint8List)}';
    } else if (!kIsWeb && nativePath != null) {
      return 'data:image/jpeg;base64,${base64Encode(await File(nativePath).readAsBytes())}';
    }
    return existing;
  }

  List<Map<String, dynamic>> _flattenSections(List<Map<String, dynamic>> sections) {
    final List<Map<String, dynamic>> result = [];
    for (var section in sections) {
      final cat = section['name']?.toString() ?? '';
      for (var item in section['items']) {
        String price = item['price']?.toString() ?? '0.00';
        if (!price.startsWith('£')) price = '£$price';
        result.add({'name': item['name'], 'price': price, 'category': cat});
      }
    }
    return result;
  }

  void _toggleServiceStatus(Map<String, dynamic> service) async {
    await _adminService.toggleServiceStatus(service['id'], !(service['isActive'] ?? true));
  }
}

// ─── Dialog State Holder ──────────────────────────────────────────────────────

class _DialogState {
  final List<Map<String, dynamic>> sections;
  final html.File? selectedFile;
  final String? selectedImagePath;
  final String? uploadedImageUrl;

  _DialogState({
    required this.sections,
    this.selectedFile,
    this.selectedImagePath,
    this.uploadedImageUrl,
  });
}

// ─── Service Dialog ───────────────────────────────────────────────────────────

class _ServiceDialog extends StatefulWidget {
  final bool isMobile;
  final String title;
  final String subtitle;
  final String submitLabel;
  final List<Map<String, dynamic>> sections;
  final TextEditingController nameController;
  final TextEditingController descController;
  final Map<String, TextEditingController> controllerCache;
  final String? uploadedImageUrl;
  final html.File? selectedFile;
  final String? selectedImagePath;
  final Uint8List Function(String) base64ToImage;
  final bool isUploading;
  final Future<void> Function(StateSetter, _DialogState Function()) onSubmit;

  const _ServiceDialog({
    required this.isMobile,
    required this.title,
    required this.subtitle,
    required this.submitLabel,
    required this.sections,
    required this.nameController,
    required this.descController,
    required this.controllerCache,
    this.uploadedImageUrl,
    this.selectedFile,
    this.selectedImagePath,
    required this.base64ToImage,
    required this.isUploading,
    required this.onSubmit,
  });

  @override
  State<_ServiceDialog> createState() => _ServiceDialogState();
}

class _ServiceDialogState extends State<_ServiceDialog> {
  late String? _imageUrl;
  late html.File? _file;
  late String? _imagePath;
  late bool _uploading;

  @override
  void initState() {
    super.initState();
    _imageUrl   = widget.uploadedImageUrl;
    _file       = widget.selectedFile;
    _imagePath  = widget.selectedImagePath;
    _uploading  = widget.isUploading;
  }

  _DialogState get _state => _DialogState(
    sections: widget.sections,
    selectedFile: _file,
    selectedImagePath: _imagePath,
    uploadedImageUrl: _imageUrl,
  );

  @override
  Widget build(BuildContext context) {
    final isMobile = widget.isMobile;

    return Dialog(
      backgroundColor: Colors.transparent,
      insetPadding: isMobile
          ? const EdgeInsets.all(12)
          : const EdgeInsets.symmetric(horizontal: 60, vertical: 32),
      child: Container(
        width: isMobile ? double.infinity : 680,
        clipBehavior: Clip.antiAlias,
        constraints: BoxConstraints(maxHeight: MediaQuery.of(context).size.height * 0.9),
        decoration: BoxDecoration(
          color: _Palette.card,
          borderRadius: BorderRadius.circular(20),
          boxShadow: [
            BoxShadow(color: Colors.black.withOpacity(0.12), blurRadius: 40, offset: const Offset(0, 20)),
          ],
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            _buildHeader(),
            Expanded(
              child: SingleChildScrollView(
                padding: const EdgeInsets.all(28),
                child: _buildForm(),
              ),
            ),
            _buildFooter(),
          ],
        ),
      ),
    );
  }

  Widget _buildHeader() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 20),
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          colors: [Color(0xFF1D4ED8), Color(0xFF2563EB)],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
      ),
      child: Row(
        children: [
          _ImageUpload(
            imageUrl: _imageUrl,
            selectedFile: _file,
            selectedImagePath: _imagePath,
            base64ToImage: widget.base64ToImage,
            onFileSelected: (f) => setState(() { _file = f; _imageUrl = null; }),
            onPathSelected: (p) => setState(() { _imagePath = p; _imageUrl = null; }),
          ),
          const SizedBox(width: 20),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(widget.title,
                    style: _Typography.display(20, color: _Palette.textOnDark)),
                const SizedBox(height: 4),
                Text(widget.subtitle,
                    style: _Typography.body(12, color: Colors.white70)),
              ],
            ),
          ),
          _IconBtn(
            icon: Icons.close_rounded,
            color: Colors.white60,
            onTap: () => Navigator.pop(context),
          ),
        ],
      ),
    );
  }

  Widget _buildForm() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _sectionLabel('Service Information'),
        const SizedBox(height: 16),
        _FieldLabel('Service Name'),
        const SizedBox(height: 6),
        _StyledField(controller: widget.nameController, hint: 'e.g., Dry Clean'),
        const SizedBox(height: 16),
        _FieldLabel('Description'),
        const SizedBox(height: 6),
        _StyledField(controller: widget.descController, hint: 'Brief description of the service…', maxLines: 3),
        const SizedBox(height: 32),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            _sectionLabel('Item Categories'),
            _SmallButton(
              label: 'Add Category',
              icon: Icons.add_rounded,
              onTap: () => setState(() {
                widget.sections.insert(0, {
                  'name': '',
                  'items': [{'name': '', 'price': ''}],
                });
              }),
            ),
          ],
        ),
        const SizedBox(height: 16),
        ...widget.sections.asMap().entries.map((e) => _CategorySection(
          sectionIndex: e.key,
          section: e.value,
          sections: widget.sections,
          controllerCache: widget.controllerCache,
          onUpdate: () => setState(() {}),
        )),
      ],
    );
  }

  Widget _buildFooter() {
    return Container(
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: _Palette.surface,
        border: Border(top: BorderSide(color: _Palette.border)),
      ),
      child: Row(
        children: [
          Expanded(
            child: OutlinedButton(
              onPressed: () => Navigator.pop(context),
              style: OutlinedButton.styleFrom(
                foregroundColor: _Palette.textSecondary,
                side: const BorderSide(color: _Palette.border),
                padding: const EdgeInsets.symmetric(vertical: 14),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              ),
              child: Text('Cancel', style: _Typography.label(14)),
            ),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: ElevatedButton(
              onPressed: _uploading
                  ? null
                  : () => widget.onSubmit(setState, () => _state),
              style: ElevatedButton.styleFrom(
                backgroundColor: _Palette.azure,
                foregroundColor: Colors.white,
                disabledBackgroundColor: _Palette.azureMid,
                elevation: 0,
                padding: const EdgeInsets.symmetric(vertical: 14),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              ),
              child: _uploading
                  ? const SizedBox(
                      width: 20, height: 20,
                      child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2),
                    )
                  : Text(widget.submitLabel, style: _Typography.label(14, color: Colors.white)),
            ),
          ),
        ],
      ),
    );
  }

  Widget _sectionLabel(String text) => Text(text,
      style: _Typography.display(15, weight: FontWeight.w700, color: _Palette.azure));
}

// ─── Category Section ─────────────────────────────────────────────────────────

class _CategorySection extends StatelessWidget {
  final int sectionIndex;
  final Map<String, dynamic> section;
  final List<Map<String, dynamic>> sections;
  final Map<String, TextEditingController> controllerCache;
  final VoidCallback onUpdate;

  const _CategorySection({
    required this.sectionIndex,
    required this.section,
    required this.sections,
    required this.controllerCache,
    required this.onUpdate,
  });

  TextEditingController _getController(String key, String init) {
    return controllerCache.putIfAbsent(key, () => TextEditingController(text: init));
  }

  @override
  Widget build(BuildContext context) {
    final catName = section['name']?.toString() ?? '';
    final displayName = catName.isEmpty ? 'New Category' : catName;
    final items = section['items'] as List;
    final catCtrl = _getController('cat_${identityHashCode(section)}', catName);

    return Container(
      margin: const EdgeInsets.only(bottom: 20),
      decoration: BoxDecoration(
        color: _Palette.card,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: _Palette.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Category header
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: BoxDecoration(
              color: _Palette.azureLight,
              borderRadius: const BorderRadius.vertical(top: Radius.circular(14)),
            ),
            child: Row(
              children: [
                const Icon(Icons.folder_open_rounded, size: 18, color: _Palette.azure),
                const SizedBox(width: 10),
                Expanded(
                  child: TextField(
                    controller: catCtrl,
                    onChanged: (v) => section['name'] = v,
                    style: _Typography.label(14, color: _Palette.textPrimary),
                    decoration: InputDecoration(
                      hintText: 'Category name (e.g. Shirts)',
                      hintStyle: _Typography.body(14),
                      isDense: true,
                      border: InputBorder.none,
                    ),
                  ),
                ),
                _IconBtn(
                  icon: Icons.delete_outline_rounded,
                  color: _Palette.rose,
                  onTap: () {
                    sections.removeAt(sectionIndex);
                    controllerCache.remove('cat_${identityHashCode(section)}');
                    onUpdate();
                  },
                ),
              ],
            ),
          ),

          // Column labels
          if (items.isNotEmpty)
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 6),
              child: Row(
                children: [
                  Expanded(flex: 4, child: Text('ITEM NAME',
                      style: _Typography.label(10, color: _Palette.textTertiary).copyWith(letterSpacing: 1))),
                  const SizedBox(width: 12),
                  Expanded(flex: 2, child: Text('PRICE (£)',
                      style: _Typography.label(10, color: _Palette.textTertiary).copyWith(letterSpacing: 1))),
                  const SizedBox(width: 40),
                ],
              ),
            ),

          const Divider(height: 1, color: _Palette.border),

          ListView.separated(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            itemCount: items.length,
            separatorBuilder: (_, __) => const Divider(height: 1, color: _Palette.borderSoft, indent: 16, endIndent: 16),
            itemBuilder: (_, i) => _ItemRow(
              sectionIndex: sectionIndex,
              itemIndex: i,
              item: items[i],
              items: items,
              controllerCache: controllerCache,
              onUpdate: onUpdate,
            ),
          ),

          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            child: Center(
              child: TextButton.icon(
                onPressed: () {
                  items.insert(0, {'name': '', 'price': ''});
                  onUpdate();
                },
                icon: const Icon(Icons.add_circle_outline_rounded, size: 18, color: _Palette.azure),
                label: Text('Add item to $displayName',
                    style: _Typography.label(13, color: _Palette.azure)),
                style: TextButton.styleFrom(
                  backgroundColor: _Palette.azureLight,
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

// ─── Item Row ─────────────────────────────────────────────────────────────────

class _ItemRow extends StatelessWidget {
  final int sectionIndex;
  final int itemIndex;
  final Map<String, dynamic> item;
  final List items;
  final Map<String, TextEditingController> controllerCache;
  final VoidCallback onUpdate;

  const _ItemRow({
    required this.sectionIndex,
    required this.itemIndex,
    required this.item,
    required this.items,
    required this.controllerCache,
    required this.onUpdate,
  });

  TextEditingController _ctrl(String key, String init) =>
      controllerCache.putIfAbsent(key, () => TextEditingController(text: init));

  @override
  Widget build(BuildContext context) {
    final nameCtrl  = _ctrl('item_name_${identityHashCode(item)}',  item['name']?.toString() ?? '');
    final priceCtrl = _ctrl('item_price_${identityHashCode(item)}', item['price']?.toString() ?? '');

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
      child: Row(
        children: [
          Expanded(
            flex: 4,
            child: TextField(
              controller: nameCtrl,
              onChanged: (v) => item['name'] = v,
              style: _Typography.body(14, color: _Palette.textPrimary),
              decoration: InputDecoration(
                hintText: 'e.g., Slim Suit',
                hintStyle: _Typography.body(14),
                isDense: true,
                contentPadding: const EdgeInsets.symmetric(vertical: 8),
                border: InputBorder.none,
              ),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            flex: 2,
            child: TextField(
              controller: priceCtrl,
              onChanged: (v) => item['price'] = v,
              keyboardType: TextInputType.number,
              style: _Typography.label(14, color: _Palette.emerald),
              decoration: InputDecoration(
                hintText: '0.00',
                hintStyle: _Typography.body(14),
                isDense: true,
                contentPadding: const EdgeInsets.symmetric(vertical: 8),
                border: InputBorder.none,
              ),
            ),
          ),
          _IconBtn(
            icon: Icons.remove_circle_outline_rounded,
            color: _Palette.textTertiary,
            size: 20,
            onTap: () {
              controllerCache.remove('item_name_${identityHashCode(item)}');
              controllerCache.remove('item_price_${identityHashCode(item)}');
              items.removeAt(itemIndex);
              onUpdate();
            },
          ),
        ],
      ),
    );
  }
}

// ─── Image Upload ─────────────────────────────────────────────────────────────

class _ImageUpload extends StatelessWidget {
  final String? imageUrl;
  final html.File? selectedFile;
  final String? selectedImagePath;
  final Uint8List Function(String) base64ToImage;
  final Function(html.File) onFileSelected;
  final Function(String) onPathSelected;

  const _ImageUpload({
    this.imageUrl,
    this.selectedFile,
    this.selectedImagePath,
    required this.base64ToImage,
    required this.onFileSelected,
    required this.onPathSelected,
  });

  @override
  Widget build(BuildContext context) {
    Widget? preview;

    if (imageUrl != null && imageUrl!.isNotEmpty) {
      preview = imageUrl!.startsWith('data:image/')
          ? Image.memory(base64ToImage(imageUrl!), fit: BoxFit.cover, width: 88, height: 88)
          : Image.network(imageUrl!, fit: BoxFit.cover, width: 88, height: 88);
    } else if (kIsWeb && selectedFile != null) {
      preview = Image.network(html.Url.createObjectUrl(selectedFile!), fit: BoxFit.cover, width: 88, height: 88);
    } else if (!kIsWeb && selectedImagePath != null) {
      preview = Image.file(File(selectedImagePath!), fit: BoxFit.cover, width: 88, height: 88);
    }

    return GestureDetector(
      onTap: () async {
        if (kIsWeb) {
          final input = html.FileUploadInputElement()..accept = 'image/*';
          input.click();
          await input.onChange.first;
          if (input.files != null && input.files!.isNotEmpty) {
            onFileSelected(input.files![0]);
          }
        }
      },
      child: Container(
        width: 88, height: 88,
        decoration: BoxDecoration(
          color: Colors.white.withOpacity(0.15),
          borderRadius: BorderRadius.circular(14),
          border: Border.all(color: Colors.white.withOpacity(0.3)),
        ),
        child: Stack(
          children: [
            if (preview != null)
              ClipRRect(
                borderRadius: BorderRadius.circular(12),
                child: preview,
              )
            else
              const Center(
                child: Icon(Icons.add_photo_alternate_outlined, color: Colors.white70, size: 32),
              ),
            Positioned(
              bottom: 4, right: 4,
              child: Container(
                padding: const EdgeInsets.all(4),
                decoration: const BoxDecoration(color: Colors.white, shape: BoxShape.circle),
                child: const Icon(Icons.camera_alt_rounded, color: _Palette.azure, size: 14),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// ─── Service Card ─────────────────────────────────────────────────────────────

class _ServiceCard extends StatelessWidget {
  final Map<String, dynamic> service;
  final VoidCallback onEdit;
  final VoidCallback onDelete;
  final Widget Function(String, String?, bool) buildImage;

  const _ServiceCard({
    required this.service,
    required this.onEdit,
    required this.onDelete,
    required this.buildImage,
  });

  @override
  Widget build(BuildContext context) {
    final isActive = service['isActive'] ?? true;
    final items    = List<Map<String, dynamic>>.from(service['items'] ?? []);
    final name     = service['name'] ?? 'Unnamed Service';
    final desc     = service['description']?.toString() ?? '';

    return Container(
      decoration: BoxDecoration(
        color: _Palette.card,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: _Palette.border),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.04),
            blurRadius: 16,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header row
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  width: 52, height: 52,
                  decoration: BoxDecoration(
                    color: isActive ? _Palette.azureLight : _Palette.surface,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: ClipRRect(
                    borderRadius: BorderRadius.circular(10),
                    child: buildImage(name, service['imageUrl'], isActive),
                  ),
                ),
                const Spacer(),
                _StatusChip(isActive: isActive),
              ],
            ),

            const SizedBox(height: 14),

            Text(name,
                style: _Typography.display(15, weight: FontWeight.w700),
                maxLines: 1,
                overflow: TextOverflow.ellipsis),

            const SizedBox(height: 2),

            Text('${items.length} item${items.length == 1 ? '' : 's'}',
                style: _Typography.body(12)),

            if (desc.isNotEmpty) ...[
              const SizedBox(height: 8),
              Text(desc,
                  style: _Typography.body(11),
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis),
            ],

            const SizedBox(height: 12),

            // Items preview
            Expanded(
              child: Container(
                width: double.infinity,
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: _Palette.surface,
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: _Palette.borderSoft),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Items', style: _Typography.label(10, color: _Palette.textTertiary).copyWith(letterSpacing: 0.8)),
                    const SizedBox(height: 6),
                    Expanded(
                      child: ListView.builder(
                        physics: const NeverScrollableScrollPhysics(),
                        itemCount: items.length > 3 ? 3 : items.length,
                        itemBuilder: (_, i) {
                          final it = items[i];
                          final price = it['price']?.toString() ?? '0.00';
                          return Padding(
                            padding: const EdgeInsets.only(bottom: 4),
                            child: Row(
                              children: [
                                Expanded(
                                  child: Text(it['name'] ?? '',
                                      style: _Typography.body(11, color: _Palette.textPrimary),
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis),
                                ),
                                Text(
                                  price.startsWith('£') ? price : '£$price',
                                  style: _Typography.label(11, color: _Palette.emerald),
                                ),
                              ],
                            ),
                          );
                        },
                      ),
                    ),
                    if (items.length > 3)
                      Text('+${items.length - 3} more',
                          style: _Typography.body(10, color: _Palette.textTertiary)),
                  ],
                ),
              ),
            ),

            const SizedBox(height: 12),

            // Actions
            Row(
              children: [
                Expanded(
                  child: _ActionButton(
                    label: 'Edit',
                    icon: Icons.edit_outlined,
                    color: _Palette.azure,
                    onTap: onEdit,
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: _ActionButton(
                    label: 'Delete',
                    icon: Icons.delete_outline_rounded,
                    color: _Palette.rose,
                    onTap: onDelete,
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

// ─── Delete Dialog ────────────────────────────────────────────────────────────

class _DeleteDialog extends StatelessWidget {
  final String serviceName;
  final VoidCallback onConfirm;

  const _DeleteDialog({required this.serviceName, required this.onConfirm});

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      backgroundColor: _Palette.card,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
      title: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(8),
            decoration: BoxDecoration(color: _Palette.roseBg, borderRadius: BorderRadius.circular(10)),
            child: const Icon(Icons.delete_outline_rounded, color: _Palette.rose, size: 20),
          ),
          const SizedBox(width: 12),
          Text('Delete Service', style: _Typography.display(17, weight: FontWeight.w700)),
        ],
      ),
      content: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('You are about to permanently delete:', style: _Typography.body(14)),
          const SizedBox(height: 10),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
            decoration: BoxDecoration(
              color: _Palette.surface,
              borderRadius: BorderRadius.circular(10),
              border: Border.all(color: _Palette.border),
            ),
            child: Text(serviceName, style: _Typography.label(14, color: _Palette.textPrimary)),
          ),
          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: _Palette.roseBg,
              borderRadius: BorderRadius.circular(10),
              border: Border.all(color: _Palette.rose.withOpacity(0.3)),
            ),
            child: Row(
              children: [
                const Icon(Icons.info_outline_rounded, size: 16, color: _Palette.rose),
                const SizedBox(width: 8),
                Expanded(
                  child: Text('This action is irreversible and will remove the service from Firebase.',
                      style: _Typography.body(11, color: _Palette.rose)),
                ),
              ],
            ),
          ),
        ],
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.of(context).pop(),
          child: Text('Cancel', style: _Typography.label(14)),
        ),
        ElevatedButton(
          onPressed: () { Navigator.of(context).pop(); onConfirm(); },
          style: ElevatedButton.styleFrom(
            backgroundColor: _Palette.rose,
            foregroundColor: Colors.white,
            elevation: 0,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
          ),
          child: const Text('Delete'),
        ),
      ],
    );
  }
}

// ─── Small Reusable Widgets ───────────────────────────────────────────────────

class _AddButton extends StatelessWidget {
  final VoidCallback onPressed;
  final bool fullWidth;

  const _AddButton({required this.onPressed, this.fullWidth = false});

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: fullWidth ? double.infinity : null,
      child: ElevatedButton.icon(
        onPressed: onPressed,
        icon: const Icon(Icons.add_rounded, size: 18),
        label: Text('Add Service', style: _Typography.label(14, color: Colors.white)),
        style: ElevatedButton.styleFrom(
          backgroundColor: _Palette.azure,
          foregroundColor: Colors.white,
          elevation: 0,
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
        ),
      ),
    );
  }
}

class _StatusChip extends StatelessWidget {
  final bool isActive;
  const _StatusChip({required this.isActive});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: isActive ? _Palette.emeraldBg : _Palette.roseBg,
        borderRadius: BorderRadius.circular(20),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 6, height: 6,
            decoration: BoxDecoration(
              color: isActive ? _Palette.emerald : _Palette.rose,
              shape: BoxShape.circle,
            ),
          ),
          const SizedBox(width: 5),
          Text(
            isActive ? 'Active' : 'Inactive',
            style: _Typography.label(10, color: isActive ? _Palette.emerald : _Palette.rose),
          ),
        ],
      ),
    );
  }
}

class _ActionButton extends StatelessWidget {
  final String label;
  final IconData icon;
  final Color color;
  final VoidCallback onTap;

  const _ActionButton({required this.label, required this.icon, required this.color, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return OutlinedButton.icon(
      onPressed: onTap,
      icon: Icon(icon, size: 14),
      label: Text(label, style: _Typography.label(13)),
      style: OutlinedButton.styleFrom(
        foregroundColor: color,
        side: BorderSide(color: color.withOpacity(0.4)),
        backgroundColor: color.withOpacity(0.04),
        padding: const EdgeInsets.symmetric(vertical: 8),
        minimumSize: const Size(0, 36),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      ),
    );
  }
}

class _IconBtn extends StatelessWidget {
  final IconData icon;
  final Color color;
  final double size;
  final VoidCallback onTap;

  const _IconBtn({required this.icon, required this.color, required this.onTap, this.size = 20});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.all(4),
        child: Icon(icon, color: color, size: size),
      ),
    );
  }
}

class _FieldLabel extends StatelessWidget {
  final String text;
  const _FieldLabel(this.text);

  @override
  Widget build(BuildContext context) =>
      Text(text, style: _Typography.label(12));
}

class _SmallButton extends StatelessWidget {
  final String label;
  final IconData icon;
  final VoidCallback onTap;

  const _SmallButton({required this.label, required this.icon, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return ElevatedButton.icon(
      onPressed: onTap,
      icon: Icon(icon, size: 16, color: Colors.white),
      label: Text(label, style: _Typography.label(13, color: Colors.white)),
      style: ElevatedButton.styleFrom(
        backgroundColor: _Palette.azure,
        foregroundColor: Colors.white,
        elevation: 0,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      ),
    );
  }
}

class _StyledField extends StatelessWidget {
  final TextEditingController controller;
  final String hint;
  final int maxLines;

  const _StyledField({required this.controller, required this.hint, this.maxLines = 1});

  @override
  Widget build(BuildContext context) {
    return TextField(
      controller: controller,
      maxLines: maxLines,
      style: _Typography.body(14, color: _Palette.textPrimary),
      decoration: InputDecoration(
        hintText: hint,
        hintStyle: _Typography.body(14),
        filled: true,
        fillColor: _Palette.surface,
        contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: _Palette.border),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: _Palette.border),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: _Palette.azure, width: 1.5),
        ),
      ),
    );
  }
}