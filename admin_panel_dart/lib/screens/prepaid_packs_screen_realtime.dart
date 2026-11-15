import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../services/firebase_admin_service.dart';
import '../providers/firebase_auth_provider.dart';
import '../services/fcm_sender_service.dart';

class PrepaidPacksScreenRealtime extends StatefulWidget {
  const PrepaidPacksScreenRealtime({super.key});

  @override
  State<PrepaidPacksScreenRealtime> createState() => _PrepaidPacksScreenRealtimeState();
}

class _PrepaidPacksScreenRealtimeState extends State<PrepaidPacksScreenRealtime> {
  final FirebaseAdminService _adminService = FirebaseAdminService();
  List<Map<String, dynamic>> _prepaidPacks = [];
  bool _isLoading = true;
  String _searchQuery = '';
  String selectedCategory = '';

  // Pack categories available
  final List<String> _packCategories = [
    'Trousers',
    '2-Piece SuShirts',
    'Duvetsits',
    'Bedding',
    'Miscellaneous',
  ];

  @override
  void initState() {
    super.initState();
    _loadPrepaidPacks();
  }

  void _loadPrepaidPacks() {
    _adminService.getPrepaidPacksStream().listen((packs) {
      if (mounted) {
        setState(() {
          _prepaidPacks = packs;
          _isLoading = false;
        });
      }
    });
  }

  List<Map<String, dynamic>> get _filteredPacks {
    if (_searchQuery.isEmpty) return _prepaidPacks;
    return _prepaidPacks.where((pack) {
      final name = pack['name']?.toString().toLowerCase() ?? '';
      final description = pack['description']?.toString().toLowerCase() ?? '';
      final category = pack['category']?.toString().toLowerCase() ?? '';
      return name.contains(_searchQuery.toLowerCase()) || 
             description.contains(_searchQuery.toLowerCase()) ||
             category.contains(_searchQuery.toLowerCase());
    }).toList();
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header
          Row(
            children: [
              Text(
                'Prepaid Packs',
                style: GoogleFonts.inter(
                  fontSize: 24,
                  fontWeight: FontWeight.bold,
                  color: const Color(0xFF1F2937),
                ),
              ),
              const Spacer(),
              ElevatedButton.icon(
                onPressed: _showAddPackDialog,
                icon: const Icon(Icons.add, size: 18),
                label: Text(
                  'Add Pack Category',
                  style: GoogleFonts.inter(
                    fontSize: 14,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF0066FF),
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                ),
              ),
            ],
          ),
          const SizedBox(height: 24),
          
          // Search Bar
          Container(
            width: 300,
            height: 40,
            decoration: BoxDecoration(
              color: const Color(0xFFF3F4F6),
              borderRadius: BorderRadius.circular(8),
              border: Border.all(color: const Color(0xFFE5E7EB)),
            ),
            child: TextField(
              decoration: const InputDecoration(
                hintText: 'Search prepaid packs...',
                prefixIcon: Icon(Icons.search, size: 20),
                border: InputBorder.none,
                contentPadding: EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              ),
              onChanged: (value) {
                setState(() {
                  _searchQuery = value;
                });
              },
            ),
          ),
          const SizedBox(height: 24),
          
          // Packs List - Match main app design
          Expanded(
            child: _isLoading
                ? const Center(child: CircularProgressIndicator())
                : _filteredPacks.isEmpty
                    ? Center(
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            const Icon(Icons.inventory_2, size: 64, color: Colors.grey),
                            const SizedBox(height: 16),
                            Text(
                              'No prepaid packs found',
                              style: GoogleFonts.inter(
                                fontSize: 18,
                                fontWeight: FontWeight.w600,
                                color: const Color(0xFF6B7280),
                              ),
                            ),
                          ],
                        ),
                      )
                    : ListView.builder(
                        itemCount: _filteredPacks.length,
                        itemBuilder: (context, index) {
                          final pack = _filteredPacks[index];
                          return _buildPackCategoryCard(pack);
                        },
                      ),
          ),
        ],
      ),
    );
  }

  // Build pack category card matching main app design
  Widget _buildPackCategoryCard(Map<String, dynamic> pack) {
    final isActive = pack['isActive'] ?? true;
    final description = pack['description'] ?? '';
    final discounts = (pack['discounts'] as List<dynamic>?)?.cast<Map<String, dynamic>>() ?? [];
    
    return Container(
      margin: const EdgeInsets.only(bottom: 24),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.all(Radius.circular(8)),
        border: Border.all(color: const Color(0xFFE5E7EB)),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.05),
            blurRadius: 10,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header Section - matches main app design
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: const Color(0xFF1E3A8A).withOpacity(0.05),
              borderRadius: const BorderRadius.vertical(top: Radius.circular(12)),
            ),
            child: Row(
              children: [
                Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    color: const Color(0xFF1E3A8A).withOpacity(0.1),
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: const Icon(
                    Icons.dry_cleaning,
                    color: Color(0xFF1E3A8A),
                    size: 22,
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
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
                                  pack['name'] ?? 'Unknown Pack',
                                  style: GoogleFonts.inter(
                                    fontWeight: FontWeight.bold,
                                    fontSize: 16,
                                    color: Colors.black,
                                  ),
                                ),
                                const SizedBox(height: 4),
                                Text(
                                  pack['category'] ?? 'Custom Category',
                                  style: GoogleFonts.inter(
                                    color: Colors.grey[600],
                                    fontSize: 11,
                                    fontWeight: FontWeight.w500,
                                  ),
                                ),
                              ],
                            ),
                          ),
                          // Status badge
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                            decoration: BoxDecoration(
                              color: isActive 
                                  ? const Color(0xFF10B981).withOpacity(0.1) 
                                  : const Color(0xFFEF4444).withOpacity(0.1),
                              borderRadius: BorderRadius.circular(12),
                            ),
                            child: Text(
                              isActive ? 'Active' : 'Inactive',
                              style: GoogleFonts.inter(
                                fontSize: 11,
                                fontWeight: FontWeight.w600,
                                color: isActive ? const Color(0xFF10B981) : const Color(0xFFEF4444),
                              ),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 4),
                      Text(
                        description,
                        style: GoogleFonts.inter(
                          color: Colors.grey[600],
                          fontSize: 12,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          
          // Pack Options - horizontal scroll matching main app
          if (discounts.isNotEmpty)
            Container(
              height: 240,
              padding: const EdgeInsets.symmetric(vertical: 16),
              child: ListView.builder(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 16),
                itemCount: discounts.length,
                itemBuilder: (context, index) {
                  final item = discounts[index];
                  return _buildPackOptionCard(item, pack);
                },
              ),
            )
          else
            Padding(
              padding: const EdgeInsets.all(16),
              child: Center(
                child: Text(
                  'No pack options added yet',
                  style: GoogleFonts.inter(
                    color: Colors.grey,
                    fontSize: 14,
                  ),
                ),
              ),
            ),
          
          // Action Buttons
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              border: Border(
                top: BorderSide(color: Colors.grey[100]!),
              ),
            ),
            child: Row(
              children: [
                // Add Option Button
                Expanded(
                  child: OutlinedButton.icon(
                    onPressed: () => _showEditPackDialog(pack),
                    icon: const Icon(Icons.add, size: 16),
                    label: const Text('Add Option'),
                    style: OutlinedButton.styleFrom(
                      foregroundColor: const Color(0xFF0066FF),
                      side: const BorderSide(color: Color(0xFF0066FF)),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                // Delete Button
                Expanded(
                  child: OutlinedButton.icon(
                    onPressed: () => _deletePack(pack),
                    icon: const Icon(Icons.delete, size: 16),
                    label: const Text('Delete'),
                    style: OutlinedButton.styleFrom(
                      foregroundColor: const Color(0xFFEF4444),
                      side: const BorderSide(color: Color(0xFFEF4444)),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  // Build individual pack option card matching main app design
  Widget _buildPackOptionCard(Map<String, dynamic> item, Map<String, dynamic> pack) {
    final count = item['count'] ?? 0;
    final label = item['label'] ?? '';
    final oldPrice = item['old'] ?? 0.0;
    final newPrice = item['new'] ?? 0.0;
    final discount = item['off'] ?? '';
    
    return Container(
      width: 180, // Even larger width as requested
      margin: const EdgeInsets.only(right: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: const Color(0xFFE5E7EB)),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.06),
            blurRadius: 10,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.center,
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          // Count and Label
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
            decoration: BoxDecoration(
              color: const Color(0xFF0066FF).withOpacity(0.05),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Text(
              "$count $label",
              style: GoogleFonts.inter(
                fontWeight: FontWeight.w800,
                fontSize: 16,
                color: const Color(0xFF1F2937),
              ),
              textAlign: TextAlign.center,
            ),
          ),
          const SizedBox(height: 12),
          // Pricing Row
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text(
                "£$oldPrice",
                style: GoogleFonts.inter(
                  decoration: TextDecoration.lineThrough,
                  color: Colors.grey[400],
                  fontSize: 11,
                ),
              ),
              const SizedBox(width: 6),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                decoration: BoxDecoration(
                  color: const Color(0xFF10B981).withOpacity(0.1),
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  "$discount OFF",
                  style: GoogleFonts.inter(
                    color: const Color(0xFF10B981),
                    fontWeight: FontWeight.bold,
                    fontSize: 10,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          // Main Price Button
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(vertical: 10),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFF0066FF), Color(0xFF0052CC)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(10),
              boxShadow: [
                BoxShadow(
                  color: const Color(0xFF0066FF).withOpacity(0.2),
                  blurRadius: 6,
                  offset: const Offset(0, 3),
                ),
              ],
            ),
            child: Text(
              "£$newPrice",
              textAlign: TextAlign.center,
              style: GoogleFonts.inter(
                color: Colors.white,
                fontWeight: FontWeight.w900,
                fontSize: 16,
              ),
            ),
          ),
          const SizedBox(height: 16),
          // Improved Action Buttons
          Row(
            children: [
              // Edit Button (Expanded for better tap target)
              Expanded(
                child: InkWell(
                  onTap: () async {
                    final result = await _showEditDiscountDialog(item);
                    if (result != null) {
                      final List<Map<String, dynamic>> currentDiscounts = 
                          (pack['discounts'] as List<dynamic>?)?.cast<Map<String, dynamic>>() ?? [];
                      
                      final updatedDiscounts = currentDiscounts.map((d) {
                        if (d['count'] == item['count'] && d['old'] == item['old']) {
                          return result;
                        }
                        return d;
                      }).toList();
                      
                      await _adminService.updatePrepaidPack(pack['id'], {
                        'discounts': updatedDiscounts,
                      });
                      
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(content: Text('Option updated successfully')),
                      );
                    }
                  },
                  borderRadius: BorderRadius.circular(8),
                  child: Container(
                    padding: const EdgeInsets.symmetric(vertical: 8),
                    decoration: BoxDecoration(
                      color: Colors.blue[50],
                      borderRadius: BorderRadius.circular(8),
                      border: Border.all(color: Colors.blue[100]!),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        const Icon(Icons.edit, size: 14, color: Color(0xFF0066FF)),
                        const SizedBox(width: 4),
                        Text(
                          'Edit',
                          style: GoogleFonts.inter(
                            color: const Color(0xFF0066FF),
                            fontWeight: FontWeight.bold,
                            fontSize: 12,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 8),
              // Delete Button (Expanded for better tap target)
              Expanded(
                child: InkWell(
                  onTap: () => _deletePackOption(pack, item),
                  borderRadius: BorderRadius.circular(8),
                  child: Container(
                    padding: const EdgeInsets.symmetric(vertical: 8),
                    decoration: BoxDecoration(
                      color: Colors.red[50],
                      borderRadius: BorderRadius.circular(8),
                      border: Border.all(color: Colors.red[100]!),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        const Icon(Icons.delete_outline, size: 14, color: Color(0xFFEF4444)),
                        const SizedBox(width: 4),
                        Text(
                          'Delete',
                          style: GoogleFonts.inter(
                            color: const Color(0xFFEF4444),
                            fontWeight: FontWeight.bold,
                            fontSize: 12,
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

  void _showAddPackDialog() {
    final nameController = TextEditingController();
    final descriptionController = TextEditingController();
    String selectedCategory = _packCategories.first;
    List<Map<String, dynamic>> pendingOptions = [];
    
    showGeneralDialog(
      context: context,
      barrierDismissible: true,
      barrierLabel: 'Add Pack Category',
      barrierColor: Colors.black.withOpacity(0.5),
      transitionDuration: const Duration(milliseconds: 300),
      pageBuilder: (context, animation, secondaryAnimation) {
        return FadeTransition(
          opacity: animation,
          child: ScaleTransition(
            scale: CurvedAnimation(
              parent: animation,
              curve: Curves.easeOutBack,
            ),
            child: Dialog(
              backgroundColor: Colors.white,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(16),
              ),
              insetPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
              child: StatefulBuilder(
                builder: (context, setDialogState) => Container(
                  width: 450, // Increased width for better layout
                  padding: const EdgeInsets.all(24),
                  child: SingleChildScrollView(
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Container(
                              width: 40,
                              height: 40,
                              decoration: BoxDecoration(
                                color: const Color(0xFF0066FF).withOpacity(0.1),
                                borderRadius: BorderRadius.circular(8),
                              ),
                              child: const Icon(
                                Icons.add_circle_outline,
                                color: Color(0xFF0066FF),
                                size: 22,
                              ),
                            ),
                            const SizedBox(width: 12),
                            Text(
                              'Add Pack Category',
                              style: GoogleFonts.inter(
                                fontWeight: FontWeight.bold,
                                fontSize: 18,
                                color: const Color(0xFF1F2937),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 20),
                        // Category Selection
                        Row(
                          children: [
                            Expanded(
                              flex: 2,
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    'Category',
                                    style: GoogleFonts.inter(
                                      fontSize: 12,
                                      fontWeight: FontWeight.w600,
                                      color: Colors.grey[700],
                                    ),
                                  ),
                                  const SizedBox(height: 8),
                                  DropdownButtonFormField<String>(
                                    value: selectedCategory,
                                    decoration: InputDecoration(
                                      border: OutlineInputBorder(
                                        borderRadius: BorderRadius.circular(8),
                                      ),
                                      contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
                                    ),
                                    items: _packCategories.map((category) {
                                      return DropdownMenuItem(
                                        value: category,
                                        child: Text(category.isEmpty ? 'Select Category' : category),
                                      );
                                    }).toList(),
                                    onChanged: (value) {
                                      setDialogState(() {
                                        selectedCategory = value!;
                                        nameController.text = '$selectedCategory prepaid pack';
                                      });
                                    },
                                  ),
                                ],
                              ),
                            ),
                            const SizedBox(width: 12),
                            Padding(
                              padding: const EdgeInsets.only(top: 20),
                              child: ElevatedButton.icon(
                                onPressed: () {
                                  _showCustomCategoryDialog(nameController, selectedCategory);
                                },
                                icon: const Icon(Icons.add, size: 16),
                                label: Text('Custom', style: GoogleFonts.inter(fontSize: 12)),
                                style: ElevatedButton.styleFrom(
                                  backgroundColor: const Color(0xFF0066FF),
                                  foregroundColor: Colors.white,
                                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 16),
                        TextField(
                          controller: nameController,
                          decoration: InputDecoration(
                            labelText: 'Pack Name',
                            border: OutlineInputBorder(borderRadius: BorderRadius.circular(8)),
                          ),
                        ),
                        const SizedBox(height: 16),
                        TextField(
                          controller: descriptionController,
                          decoration: InputDecoration(
                            labelText: 'Description',
                            border: OutlineInputBorder(borderRadius: BorderRadius.circular(8)),
                          ),
                          maxLines: 2,
                        ),
                        const SizedBox(height: 24),
                        // Pack Options Section
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              'Pack Options (${pendingOptions.length})',
                              style: GoogleFonts.inter(fontWeight: FontWeight.bold, fontSize: 14),
                            ),
                            TextButton.icon(
                              onPressed: () async {
                                final result = await _showAddDiscountDialog();
                                if (result != null) {
                                  setDialogState(() {
                                    pendingOptions.add(result);
                                  });
                                }
                              },
                              icon: const Icon(Icons.add, size: 18),
                              label: const Text('Add Option'),
                              style: TextButton.styleFrom(foregroundColor: const Color(0xFF0066FF)),
                            ),
                          ],
                        ),
                        if (pendingOptions.isEmpty)
                          Container(
                            padding: const EdgeInsets.symmetric(vertical: 20),
                            width: double.infinity,
                            decoration: BoxDecoration(
                              color: Colors.grey[50],
                              borderRadius: BorderRadius.circular(8),
                              border: Border.all(color: Colors.grey[200]!),
                            ),
                            child: Column(
                              children: [
                                Icon(Icons.info_outline, color: Colors.grey[400], size: 24),
                                const SizedBox(height: 8),
                                Text(
                                  'No options added yet. Click "Add Option" above.',
                                  style: GoogleFonts.inter(fontSize: 11, color: Colors.grey[500]),
                                ),
                              ],
                            ),
                          )
                        else
                          ListView.separated(
                            shrinkWrap: true,
                            physics: const NeverScrollableScrollPhysics(),
                            itemCount: pendingOptions.length,
                            separatorBuilder: (context, index) => const SizedBox(height: 8),
                            itemBuilder: (context, index) {
                              final opt = pendingOptions[index];
                              return Container(
                                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                                decoration: BoxDecoration(
                                  color: Colors.blue[50]?.withOpacity(0.5),
                                  borderRadius: BorderRadius.circular(8),
                                  border: Border.all(color: Colors.blue[100]!),
                                ),
                                child: Row(
                                  children: [
                                    CircleAvatar(
                                      radius: 12,
                                      backgroundColor: const Color(0xFF0066FF),
                                      child: Text(
                                        '${opt['count']}',
                                        style: const TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.bold),
                                      ),
                                    ),
                                    const SizedBox(width: 12),
                                    Expanded(
                                      child: Column(
                                        crossAxisAlignment: CrossAxisAlignment.start,
                                        children: [
                                          Text('${opt['label']}', style: GoogleFonts.inter(fontWeight: FontWeight.w600, fontSize: 13)),
                                          Text('Price: £${opt['new']} (${opt['off']} OFF)', style: GoogleFonts.inter(fontSize: 11, color: Colors.grey[600])),
                                        ],
                                      ),
                                    ),
                                    IconButton(
                                      icon: const Icon(Icons.edit, size: 18, color: Colors.blue),
                                      onPressed: () async {
                                        final result = await _showEditDiscountDialog(opt);
                                        if (result != null) {
                                          setDialogState(() {
                                            if (result['__deleted__'] == true) {
                                              pendingOptions.removeAt(index);
                                            } else {
                                              pendingOptions[index] = result;
                                            }
                                          });
                                        }
                                      },
                                    ),
                                    IconButton(
                                      icon: const Icon(Icons.delete_outline, size: 18, color: Colors.red),
                                      onPressed: () {
                                        setDialogState(() {
                                          pendingOptions.removeAt(index);
                                        });
                                      },
                                    ),
                                  ],
                                ),
                              );
                            },
                          ),
                        const SizedBox(height: 24),
                        // Final Action Buttons
                        Row(
                          mainAxisAlignment: MainAxisAlignment.end,
                          children: [
                            TextButton(
                              onPressed: () => Navigator.pop(context),
                              child: Text('Cancel', style: GoogleFonts.inter(color: Colors.grey[600])),
                            ),
                            const SizedBox(width: 12),
                            ElevatedButton(
                              onPressed: () async {
                                if (nameController.text.isNotEmpty) {
                                  // Data preparation
                                  final packData = {
                                    'name': nameController.text,
                                    'description': descriptionController.text.isNotEmpty 
                                        ? descriptionController.text 
                                        : 'For dry cleaning or wash & iron',
                                    'category': selectedCategory,
                                    'discounts': pendingOptions,
                                    'soldCount': 0,
                                    'isActive': true,
                                    'order': _prepaidPacks.length,
                                    'createdAt': DateTime.now(),
                                  };
                                  
                                  // BULK SAVE TO FIRESTORE
                                  await _adminService.createPrepaidPack(packData);
                                  
                                  // BULK NOTIFICATION SEND
                                  if (pendingOptions.isNotEmpty) {
                                    debugPrint('PrepaidPacks: Bulk saving and sending broadcast notification');
                                    try {
                                      final fcmService = context.read<FCMSenderService>();
                                      await fcmService.sendNotification(
                                        title: '🌟 New Prepaid Pack: ${nameController.text}',
                                        body: 'We\'ve added several new savings options for ${selectedCategory}! Open the app to check them out.',
                                        topic: 'prepaid_packs',
                                        data: {
                                          'type': 'prepaid_pack',
                                          'category': selectedCategory,
                                        },
                                      );
                                    } catch (e) {
                                      debugPrint('PrepaidPacks: Error sending notification: $e');
                                    }
                                  }
    
                                  Navigator.pop(context);
                                  ScaffoldMessenger.of(context).showSnackBar(
                                    const SnackBar(content: Text('Pack category and options saved successfully')),
                                  );
                                }
                              },
                              style: ElevatedButton.styleFrom(
                                backgroundColor: const Color(0xFF0066FF),
                                padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                              ),
                              child: Text(
                                'Save & Notify All',
                                style: GoogleFonts.inter(color: Colors.white, fontWeight: FontWeight.w600),
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ),
        );
      },
    );
  }

  void _showEditPackDialog(Map<String, dynamic> pack) {
    final nameController = TextEditingController(text: pack['name'] ?? '');
    final descriptionController = TextEditingController(text: pack['description'] ?? '');
    String selectedCategory = pack['category'] ?? _packCategories.first;
    List<Map<String, dynamic>> pendingOptions = List.from(pack['discounts'] ?? []);
    
    showDialog(
      context: context,
      builder: (context) => Dialog(
        backgroundColor: Colors.white,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        insetPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
        child: StatefulBuilder(
          builder: (context, setDialogState) => Container(
            width: 450,
            padding: const EdgeInsets.all(24),
            child: SingleChildScrollView(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Container(
                        width: 40,
                        height: 40,
                        decoration: BoxDecoration(
                          color: Colors.orange.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(8),
                        ),
                        child: const Icon(Icons.edit_note, color: Colors.orange, size: 24),
                      ),
                      const SizedBox(width: 12),
                      Text(
                        'Edit Pack Category',
                        style: GoogleFonts.inter(fontWeight: FontWeight.bold, fontSize: 18),
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),
                  // Category Dropdown
                  Text(
                    'Category',
                    style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w600, color: Colors.grey[700]),
                  ),
                  const SizedBox(height: 8),
                  DropdownButtonFormField<String>(
                    value: selectedCategory,
                    decoration: InputDecoration(
                      border: OutlineInputBorder(borderRadius: BorderRadius.circular(8)),
                      contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
                    ),
                    items: _packCategories.map((category) {
                      return DropdownMenuItem(value: category, child: Text(category));
                    }).toList(),
                    onChanged: (value) {
                      setDialogState(() {
                        selectedCategory = value!;
                      });
                    },
                  ),
                  const SizedBox(height: 16),
                  TextField(
                    controller: nameController,
                    decoration: InputDecoration(
                      labelText: 'Pack Name',
                      border: OutlineInputBorder(borderRadius: BorderRadius.circular(8)),
                    ),
                  ),
                  const SizedBox(height: 16),
                  TextField(
                    controller: descriptionController,
                    decoration: InputDecoration(
                      labelText: 'Description',
                      border: OutlineInputBorder(borderRadius: BorderRadius.circular(8)),
                    ),
                    maxLines: 2,
                  ),
                  const SizedBox(height: 24),
                  // Pack Options Section
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        'Pack Options (${pendingOptions.length})',
                        style: GoogleFonts.inter(fontWeight: FontWeight.bold, fontSize: 14),
                      ),
                      TextButton.icon(
                        onPressed: () async {
                          final result = await _showAddDiscountDialog();
                          if (result != null) {
                            setDialogState(() {
                              pendingOptions.add(result);
                            });
                          }
                        },
                        icon: const Icon(Icons.add, size: 18),
                        label: const Text('Add Option'),
                        style: TextButton.styleFrom(foregroundColor: const Color(0xFF0066FF)),
                      ),
                    ],
                  ),
                  if (pendingOptions.isEmpty)
                    Container(
                      padding: const EdgeInsets.symmetric(vertical: 20),
                      width: double.infinity,
                      decoration: BoxDecoration(
                        color: Colors.grey[50],
                        borderRadius: BorderRadius.circular(8),
                        border: Border.all(color: Colors.grey[200]!),
                      ),
                      child: Center(
                        child: Text('No options added yet.', style: GoogleFonts.inter(fontSize: 11, color: Colors.grey[500])),
                      ),
                    )
                  else
                    ListView.separated(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      itemCount: pendingOptions.length,
                      separatorBuilder: (context, index) => const SizedBox(height: 8),
                      itemBuilder: (context, index) {
                        final opt = pendingOptions[index];
                        return Container(
                          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                          decoration: BoxDecoration(
                            color: Colors.orange[50]?.withOpacity(0.3),
                            borderRadius: BorderRadius.circular(8),
                            border: Border.all(color: Colors.orange[100]!),
                          ),
                          child: Row(
                            children: [
                              CircleAvatar(
                                radius: 12,
                                backgroundColor: Colors.orange,
                                child: Text(
                                  '${opt['count']}',
                                  style: const TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.bold),
                                ),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text('${opt['label']}', style: GoogleFonts.inter(fontWeight: FontWeight.w600, fontSize: 13)),
                                    Text('Price: £${opt['new']} (${opt['off']})', style: GoogleFonts.inter(fontSize: 11, color: Colors.grey[600])),
                                  ],
                                ),
                              ),
                              IconButton(
                                icon: const Icon(Icons.edit, size: 18, color: Colors.blue),
                                onPressed: () async {
                                  final result = await _showEditDiscountDialog(opt);
                                  if (result != null) {
                                    setDialogState(() {
                                      if (result['__deleted__'] == true) {
                                        pendingOptions.removeAt(index);
                                      } else {
                                        pendingOptions[index] = result;
                                      }
                                    });
                                  }
                                },
                              ),
                              IconButton(
                                icon: const Icon(Icons.delete_outline, size: 18, color: Colors.red),
                                onPressed: () {
                                  setDialogState(() {
                                    pendingOptions.removeAt(index);
                                  });
                                },
                              ),
                            ],
                          ),
                        );
                      },
                    ),
                  const SizedBox(height: 24),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.end,
                    children: [
                      TextButton(
                        onPressed: () => Navigator.pop(context),
                        child: Text('Cancel', style: GoogleFonts.inter(color: Colors.grey[600])),
                      ),
                      const SizedBox(width: 12),
                      ElevatedButton(
                        onPressed: () async {
                          if (nameController.text.isNotEmpty) {
                            final packData = {
                              'name': nameController.text,
                              'description': descriptionController.text,
                              'category': selectedCategory,
                              'discounts': pendingOptions,
                            };
                            
                            await _adminService.updatePrepaidPack(pack['id'], packData);
                            
                            // Send notification to all users about the update
                            debugPrint('PrepaidPacks: Bulk updating and sending notification for: ${nameController.text}');
                            try {
                              final fcmService = context.read<FCMSenderService>();
                              await fcmService.sendNotification(
                                title: '🔄 Offer Updated: ${nameController.text}',
                                body: 'We\'ve updated the pricing and options for ${nameController.text}. Check out the new deals!',
                                topic: 'prepaid_packs',
                                data: {
                                  'type': 'prepaid_pack',
                                  'category': selectedCategory,
                                },
                              );
                            } catch (e) {
                              debugPrint('PrepaidPacks: Error sending notification: $e');
                            }
    
                            Navigator.pop(context);
                            ScaffoldMessenger.of(context).showSnackBar(
                              const SnackBar(content: Text('Pack category and options updated successfully')),
                            );
                          }
                        },
                        style: ElevatedButton.styleFrom(
                          backgroundColor: const Color(0xFF0066FF),
                          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                        ),
                        child: Text(
                          'Update & Notify All',
                          style: GoogleFonts.inter(color: Colors.white, fontWeight: FontWeight.w600),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Future<Map<String, dynamic>?> _showAddDiscountDialog() async {
    final countController = TextEditingController();
    final labelController = TextEditingController(text: 'items');
    final oldPriceController = TextEditingController();
    final newPriceController = TextEditingController();
    final discountController = TextEditingController();
    
    // Note: We used to have calculateDiscount() here that fought with _calculateDiscountedPrice.
    // We now rely on _calculateDiscountedPrice which calculates Price from % instead of % from Price.
    
    return showDialog<Map<String, dynamic>>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setState) => AlertDialog(
          title: Text(
            'Add Pack Option',
            style: GoogleFonts.inter(fontWeight: FontWeight.bold),
          ),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Row(
                  children: [
                    Expanded(
                      flex: 2,
                      child: TextField(
                        controller: countController,
                        decoration: InputDecoration(
                          labelText: 'Count',
                          hintText: 'e.g., 5',
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(8),
                          ),
                        ),
                        keyboardType: TextInputType.number,
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      flex: 3,
                      child: TextField(
                        controller: labelController,
                        decoration: InputDecoration(
                          labelText: 'Label',
                          hintText: 'e.g., items',
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(8),
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                TextField(
                  controller: oldPriceController,
                  decoration: InputDecoration(
                    labelText: 'Original Price (£)',
                    hintText: 'e.g., 17.45',
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(8),
                    ),
                  ),
                  keyboardType: TextInputType.number,
                  onChanged: (value) {
                    _calculateDiscountedPrice(oldPriceController, discountController, newPriceController);
                  },
                ),
                const SizedBox(height: 16),
                Row(
                  children: [
                    Expanded(
                      flex: 2,
                      child: TextField(
                        controller: discountController,
                        decoration: InputDecoration(
                          labelText: 'Discount (%)',
                          hintText: 'e.g., 15',
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(8),
                          ),
                          suffixText: '%',
                        ),
                        keyboardType: TextInputType.number,
                        onChanged: (value) {
                          _calculateDiscountedPrice(oldPriceController, discountController, newPriceController);
                        },
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      flex: 3,
                      child: TextField(
                        controller: newPriceController,
                        decoration: InputDecoration(
                          labelText: 'Discounted Price (£)',
                          hintText: 'Auto-calculated',
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(8),
                          ),
                        ),
                        keyboardType: TextInputType.number,
                        readOnly: false, // User can override the calculation if needed
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: const Color(0xFF10B981).withOpacity(0.1),
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: const Color(0xFF10B981)),
                  ),
                  child: Row(
                    children: [
                      const Icon(Icons.calculate, color: Color(0xFF10B981), size: 20),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          'Discount: ${discountController.text.isEmpty ? '0%' : discountController.text}%',
                          style: GoogleFonts.inter(
                            fontWeight: FontWeight.w600,
                            color: Colors.grey[700],
                          ),
                        ),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: BoxDecoration(
                          color: const Color(0xFF10B981),
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Text(
                          'Save: £${newPriceController.text}',
                          style: GoogleFonts.inter(
                            fontWeight: FontWeight.bold,
                            color: Colors.white,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  'Enter discount percentage - discounted price will be calculated automatically',
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    color: Colors.grey,
                  ),
                ),
              ],
            ),
          ),
          actions: <Widget>[
            TextButton(
              onPressed: () => Navigator.pop(context, null),
              child: Text(
                'Cancel',
                style: GoogleFonts.inter(color: Colors.grey[600]),
              ),
            ),
            ElevatedButton(
              onPressed: () {
                if (countController.text.isNotEmpty && 
                    newPriceController.text.isNotEmpty) {
                  
                  final count = int.tryParse(countController.text) ?? 0;
                  final originalPrice = double.tryParse(oldPriceController.text) ?? 0.0;
                  final newPrice = double.tryParse(newPriceController.text) ?? 0.0;
                  final discountPercentage = double.tryParse(discountController.text.replaceAll('%', '')) ?? 0.0;
                  final discount = discountPercentage > 0 ? '${discountPercentage.round()}%' : '0%';
                
                  final newDiscount = {
                    'count': count,
                    'label': labelController.text,
                    'old': originalPrice,
                    'new': newPrice,
                    'off': discount,
                  };
                  
                  // Return the result to the parent instead of saving to Firestore
                  Navigator.pop(context, newDiscount);
                }
              },
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFF0066FF),
              ),
              child: Text(
                'Add',
                style: GoogleFonts.inter(color: Colors.white),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Future<Map<String, dynamic>?> _showEditDiscountDialog(Map<String, dynamic> discount) async {
    final countController = TextEditingController(text: discount['count']?.toString() ?? '');
    final labelController = TextEditingController(text: discount['label'] ?? '');
    final oldPriceController = TextEditingController(text: discount['old']?.toString() ?? '');
    final newPriceController = TextEditingController(text: discount['new']?.toString() ?? '');
    final discountController = TextEditingController(text: discount['off']?.toString().replaceAll('%', '') ?? '');
    
    return showDialog<Map<String, dynamic>>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setState) => AlertDialog(
          title: Text(
            'Edit Pack Option',
            style: GoogleFonts.inter(fontWeight: FontWeight.bold),
          ),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Row(
                  children: [
                    Expanded(
                      flex: 2,
                      child: TextField(
                        controller: countController,
                        decoration: InputDecoration(
                          labelText: 'Count',
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(8),
                          ),
                        ),
                        keyboardType: TextInputType.number,
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      flex: 3,
                      child: TextField(
                        controller: labelController,
                        decoration: InputDecoration(
                          labelText: 'Label',
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(8),
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                TextField(
                  controller: oldPriceController,
                  decoration: InputDecoration(
                    labelText: 'Original Price (£)',
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(8),
                    ),
                  ),
                  keyboardType: TextInputType.number,
                  onChanged: (value) {
                    setState(() {
                      _calculateDiscountedPrice(oldPriceController, discountController, newPriceController);
                    });
                  },
                ),
                const SizedBox(height: 16),
                Row(
                  children: [
                    Expanded(
                      flex: 2,
                      child: TextField(
                        controller: discountController,
                        decoration: InputDecoration(
                          labelText: 'Discount (%)',
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(8),
                          ),
                          suffixText: '%',
                        ),
                        keyboardType: TextInputType.number,
                        onChanged: (value) {
                          setState(() {
                            _calculateDiscountedPrice(oldPriceController, discountController, newPriceController);
                          });
                        },
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      flex: 3,
                      child: TextField(
                        controller: newPriceController,
                        decoration: InputDecoration(
                          labelText: 'Discounted Price (£)',
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(8),
                          ),
                        ),
                        keyboardType: TextInputType.number,
                        readOnly: false,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                // Calculation Summary Box
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: const Color(0xFF10B981).withOpacity(0.1),
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: const Color(0xFF10B981)),
                  ),
                  child: Row(
                    children: [
                      const Icon(Icons.calculate, color: Color(0xFF10B981), size: 20),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          'Discount: ${discountController.text.isEmpty ? '0' : discountController.text}%',
                          style: GoogleFonts.inter(
                            fontWeight: FontWeight.w600,
                            color: Colors.grey[700],
                          ),
                        ),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: BoxDecoration(
                          color: const Color(0xFF10B981),
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Text(
                          'Price: £${newPriceController.text}',
                          style: GoogleFonts.inter(
                            fontWeight: FontWeight.bold,
                            color: Colors.white,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                // Remove option button (locally)
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () {
                      Navigator.pop(context, {'__deleted__': true});
                    },
                    icon: const Icon(Icons.delete, color: Colors.red),
                    label: const Text('Remove This Option', style: TextStyle(color: Colors.red)),
                    style: OutlinedButton.styleFrom(
                      side: const BorderSide(color: Colors.red),
                    ),
                  ),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context, null),
              child: Text(
                'Cancel',
                style: GoogleFonts.inter(color: Colors.grey[600]),
              ),
            ),
            ElevatedButton(
              onPressed: () {
                if (countController.text.isNotEmpty && 
                    newPriceController.text.isNotEmpty) {
                  
                  final oldPrice = double.tryParse(oldPriceController.text) ?? 0.0;
                  final newPrice = double.tryParse(newPriceController.text) ?? 0.0;
                  final discountVal = discountController.text.isNotEmpty 
                      ? '${discountController.text}%' 
                      : '0%';
                  
                  final updatedDiscount = {
                    'count': int.tryParse(countController.text) ?? 0,
                    'label': labelController.text,
                    'old': oldPrice,
                    'new': newPrice,
                    'off': discountVal,
                  };
                  
                  Navigator.pop(context, updatedDiscount);
                }
              },
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFF0066FF),
              ),
              child: Text(
                'Update',
                style: GoogleFonts.inter(color: Colors.white),
              ),
            ),
          ],
        ),
      ),
    );
  }

  void _togglePackStatus(Map<String, dynamic> pack) async {
    await _adminService.updatePrepaidPack(pack['id'], {
      'isActive': !(pack['isActive'] ?? true),
    });
    
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(pack['isActive'] ?? true 
            ? 'Prepaid pack deactivated' 
            : 'Prepaid pack activated'),
      ),
    );
  }

  void _deletePack(Map<String, dynamic> pack) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(
          'Delete Pack Category',
          style: GoogleFonts.inter(fontWeight: FontWeight.bold),
        ),
        content: Text(
          'Are you sure you want to delete "${pack['name']}"? This will also delete all pack options.',
          style: GoogleFonts.inter(),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: Text(
              'Cancel',
              style: GoogleFonts.inter(color: Colors.grey[600]),
            ),
          ),
          ElevatedButton(
            onPressed: () async {
              await _adminService.deletePrepaidPack(pack['id']);
              Navigator.pop(context);
              
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Pack category deleted')),
              );
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFFEF4444),
            ),
            child: Text(
              'Delete',
              style: GoogleFonts.inter(color: Colors.white),
            ),
          ),
        ],
      ),
    );
  }

  // Delete individual pack option (Direct)
  void _deletePackOption(Map<String, dynamic> pack, Map<String, dynamic> option) async {
    final currentDiscounts = (pack['discounts'] as List<dynamic>?)?.cast<Map<String, dynamic>>() ?? [];
    final updatedDiscounts = currentDiscounts.where((d) => 
      // Compare by count and old price to find the exact match
      !(d['count'] == option['count'] && d['old'] == option['old'])
    ).toList();
    
    await _adminService.updatePrepaidPack(pack['id'], {
      'discounts': updatedDiscounts,
    });
    
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('Pack option deleted instantly'),
        backgroundColor: Colors.redAccent,
        duration: Duration(seconds: 2),
      ),
    );
  }

  void _showCustomCategoryDialog(TextEditingController nameController, String currentCategory) {
    final customCategoryController = TextEditingController();
    
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(
          'Add Custom Category',
          style: GoogleFonts.inter(fontWeight: FontWeight.bold),
        ),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              'Enter a custom category name',
              style: GoogleFonts.inter(color: Colors.grey[600]),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: customCategoryController,
              decoration: InputDecoration(
                labelText: 'Custom Category',
                hintText: 'e.g., Winter Wear',
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(8),
                ),
              ),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: Text(
              'Cancel',
              style: GoogleFonts.inter(color: Colors.grey[600]),
            ),
          ),
          ElevatedButton(
            onPressed: () {
              if (customCategoryController.text.isNotEmpty) {
                setState(() {
                  // Add to categories list
                  if (!_packCategories.contains(customCategoryController.text)) {
                    _packCategories.add(customCategoryController.text);
                  }
                  selectedCategory = customCategoryController.text;
                  nameController.text = '$selectedCategory prepaid pack';
                });
                Navigator.pop(context);
              }
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF0066FF),
            ),
            child: Text(
              'Add',
              style: GoogleFonts.inter(color: Colors.white),
            ),
          ),
        ],
      ),
    );
  }

  void _calculateDiscountedPrice(TextEditingController oldPriceController, TextEditingController discountController, TextEditingController newPriceController) {
    try {
      final String oldPriceStr = oldPriceController.text.trim();
      final String discountStr = discountController.text.replaceAll('%', '').trim();
      
      final originalPrice = double.tryParse(oldPriceStr) ?? 0.0;
      final discountPercentage = double.tryParse(discountStr) ?? 0.0;
      
      if (originalPrice > 0) {
        final discountedPrice = originalPrice * (1 - (discountPercentage / 100));
        // Use a clean formatting for the price
        String formattedPrice = discountedPrice.toStringAsFixed(2);
        if (formattedPrice.endsWith('.00')) {
          formattedPrice = discountedPrice.toInt().toString();
        }
        newPriceController.text = formattedPrice;
      }
    } catch (e) {
      debugPrint('Error calculating price: $e');
    }
  }
}

