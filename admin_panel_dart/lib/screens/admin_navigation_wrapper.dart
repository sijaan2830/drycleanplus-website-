import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../widgets/responsive.dart';
import '../providers/firebase_auth_provider.dart';
import 'dashboard_screen_realtime.dart';
import 'orders_screen_realtime.dart';
import 'customers_screen_realtime.dart';
import 'services_screen_realtime.dart';
import 'timeslots_screen_realtime.dart';
import 'prepaid_packs_screen_realtime.dart';
import 'analytics_screen_realtime.dart';
import 'offers_screen_realtime.dart';
import 'notices_screen_realtime.dart';
import 'settings_screen_realtime.dart';
import 'login_screen.dart';
import '../widgets/dc_plus_logo_badge.dart';

class AdminNavigationWrapper extends StatefulWidget {
  const AdminNavigationWrapper({super.key});

  static void switchTab(BuildContext context, int index) {
    final state = context.findAncestorStateOfType<_AdminNavigationWrapperState>();
    state?.setIndex(index);
  }

  @override
  State<AdminNavigationWrapper> createState() => _AdminNavigationWrapperState();
}

class _AdminNavigationWrapperState extends State<AdminNavigationWrapper> {
  int _selectedIndex = 0;
  bool _isSidebarCollapsed = false;
  final GlobalKey<ScaffoldState> _scaffoldKey = GlobalKey<ScaffoldState>();

  void setIndex(int index) {
    if (index >= 0 && index < _navigationItems.length) {
      setState(() {
        _selectedIndex = index;
      });
    }
  }

  final List<NavigationItem> _navigationItems = [
    NavigationItem(
      icon: Icons.dashboard,
      label: 'Dashboard',
      screen: const DashboardScreenRealtime(),
    ),
    NavigationItem(
      icon: Icons.shopping_bag,
      label: 'Orders',
      screen: const OrdersScreenRealtime(),
    ),
    NavigationItem(
      icon: Icons.people,
      label: 'Customers',
      screen: const CustomersScreen(),
    ),
    NavigationItem(
      icon: Icons.category,
      label: 'Services',
      screen: const ServicesScreenRealtime(),
    ),
    NavigationItem(
      icon: Icons.schedule,
      label: 'Time Slots',
      screen: const TimeslotsScreenRealtime(),
    ),
    NavigationItem(
      icon: Icons.inventory_2,
      label: 'Prepaid Pack',
      screen: const PrepaidPacksScreenRealtime(),
    ),
    NavigationItem(
      icon: Icons.analytics,
      label: 'Analytics',
      screen: const AnalyticsScreenRealtime(),
    ),
    NavigationItem(
      icon: Icons.local_offer,
      label: 'Offers',
      screen: const OffersScreenRealtime(),
    ),
    NavigationItem(
      icon: Icons.campaign_rounded,
      label: 'Notices',
      screen: const NoticesScreenRealtime(),
    ),
    NavigationItem(
      icon: Icons.settings,
      label: 'Settings',
      screen: const SettingsScreenRealtime(),
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final bool isDesktop = Responsive.isDesktop(context);

    return Scaffold(
      key: _scaffoldKey,
      backgroundColor: const Color(0xFFF8F9FA),
      appBar: !isDesktop
          ? AppBar(
              backgroundColor: Colors.white,
              elevation: 0,
              leading: IconButton(
                icon: const Icon(Icons.menu, color: Color(0xFF0066FF)),
                onPressed: () => _scaffoldKey.currentState?.openDrawer(),
              ),
              title: Text(
                _navigationItems[_selectedIndex].label,
                style: GoogleFonts.inter(
                  color: const Color(0xFF1A1A2E),
                  fontWeight: FontWeight.bold,
                  fontSize: 18,
                ),
              ),
              centerTitle: true,
            )
          : null,
      drawer: !isDesktop
          ? Drawer(
              width: 280,
              child: _buildSidebarContent(),
            )
          : null,
      body: Row(
        children: [
          // Sidebar for Desktop
          if (isDesktop)
            AnimatedContainer(
              duration: const Duration(milliseconds: 300),
              width: _isSidebarCollapsed ? 80 : 280,
              decoration: BoxDecoration(
                color: Colors.white,
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withOpacity(0.05),
                    blurRadius: 10,
                    offset: const Offset(0, 0),
                  ),
                ],
              ),
              child: _buildSidebarContent(),
            ),

          // Main Content Area
          Expanded(
            child: _navigationItems[_selectedIndex].screen,
          ),
        ],
      ),
    );
  }

  Widget _buildSidebarContent() {
    final bool isDesktop = Responsive.isDesktop(context);
    final bool isCollapsed = isDesktop && _isSidebarCollapsed;

    return Column(
      children: [
        // Header
        Container(
          padding: EdgeInsets.all(isCollapsed ? 12 : 24),
          decoration: const BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [
                Color(0xFF0066FF),
                Color(0xFF0044CC),
              ],
            ),
          ),
          child: Column(
            crossAxisAlignment: isCollapsed ? CrossAxisAlignment.center : CrossAxisAlignment.start,
            children: [
              // Mobile Close Button OR Desktop Toggle Button
              if (!isDesktop)
                Align(
                  alignment: Alignment.topRight,
                  child: IconButton(
                    icon: const Icon(Icons.close, color: Colors.white, size: 20),
                    onPressed: () => Navigator.pop(context),
                  ),
                )
              else
                Align(
                  alignment: isCollapsed ? Alignment.center : Alignment.topRight,
                  child: IconButton(
                    icon: Icon(
                      isCollapsed ? Icons.menu : Icons.menu_open,
                      color: Colors.white.withOpacity(0.8),
                      size: 20,
                    ),
                    onPressed: () {
                      setState(() {
                        _isSidebarCollapsed = !_isSidebarCollapsed;
                      });
                    },
                  ),
                ),
              
              Row(
                mainAxisAlignment: isCollapsed ? MainAxisAlignment.center : MainAxisAlignment.start,
                children: [
                  const DCPlusLogoBadge(size: 38),
                  if (!isCollapsed) ...[
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'DryClean Plus',
                            style: GoogleFonts.inter(
                              fontSize: 18,
                              fontWeight: FontWeight.bold,
                              color: Colors.white,
                            ),
                            overflow: TextOverflow.ellipsis,
                          ),
                          Text(
                            'Admin Panel',
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              color: Colors.white.withOpacity(0.8),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ],
              ),
              if (!isCollapsed) ...[
                const SizedBox(height: 16),
                Consumer<FirebaseAuthProvider>(
                  builder: (context, authProvider, child) {
                    return Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: Colors.white.withOpacity(0.15),
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Row(
                        children: [
                          Icon(
                            Icons.admin_panel_settings,
                            color: Colors.white.withOpacity(0.9),
                            size: 16,
                          ),
                          const SizedBox(width: 8),
                          Expanded(
                            child: Text(
                              authProvider.user?.email ?? 'Admin',
                              style: GoogleFonts.inter(
                                fontSize: 12,
                                color: Colors.white,
                                fontWeight: FontWeight.w500,
                              ),
                              overflow: TextOverflow.ellipsis,
                            ),
                          ),
                        ],
                      ),
                    );
                  },
                ),
              ],
            ],
          ),
        ),

        // Navigation Items
        Expanded(
          child: ListView.builder(
            padding: const EdgeInsets.symmetric(vertical: 16),
            itemCount: _navigationItems.length,
            itemBuilder: (context, index) {
              final item = _navigationItems[index];
              final isSelected = _selectedIndex == index;

              return Padding(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 2),
                child: Material(
                  color: Colors.transparent,
                  child: InkWell(
                    onTap: () {
                      setState(() {
                        _selectedIndex = index;
                      });
                      if (!isDesktop) {
                        _scaffoldKey.currentState?.closeDrawer();
                      }
                    },
                    borderRadius: BorderRadius.circular(12),
                    splashColor: const Color(0xFF0066FF).withOpacity(0.1),
                    highlightColor: Colors.transparent,
                    hoverColor: const Color(0xFF0066FF).withOpacity(0.05),
                    child: Container(
                      padding: EdgeInsets.symmetric(
                        horizontal: isCollapsed ? 0 : 16, 
                        vertical: 12
                      ),
                      decoration: BoxDecoration(
                        color: isSelected ? const Color(0xFF0066FF).withOpacity(0.1) : Colors.transparent,
                        borderRadius: BorderRadius.circular(12),
                        border: isSelected ? Border.all(color: const Color(0xFF0066FF).withOpacity(0.3)) : null,
                      ),
                      child: Row(
                        mainAxisAlignment: isCollapsed ? MainAxisAlignment.center : MainAxisAlignment.start,
                        children: [
                          Icon(
                            item.icon,
                            color: isSelected ? const Color(0xFF0066FF) : Colors.grey[600],
                            size: 20,
                          ),
                          if (!isCollapsed) ...[
                            const SizedBox(width: 12),
                            Expanded(
                              child: Text(
                                item.label,
                                style: GoogleFonts.inter(
                                  fontSize: 14,
                                  fontWeight: isSelected ? FontWeight.w600 : FontWeight.w500,
                                  color: isSelected ? const Color(0xFF0066FF) : Colors.grey[700],
                                ),
                              ),
                            ),
                            if (isSelected)
                              Container(
                                width: 4,
                                height: 4,
                                decoration: const BoxDecoration(
                                  color: Color(0xFF0066FF),
                                  shape: BoxShape.circle,
                                ),
                              ),
                          ],
                        ],
                      ),
                    ),
                  ),
                ),
              );
            },
          ),
        ),

        // Logout Button
        if (!isCollapsed)
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              border: Border(
                top: BorderSide(color: Colors.grey[200]!),
              ),
            ),
            child: Material(
              color: Colors.transparent,
              child: InkWell(
                onTap: _handleLogout,
                borderRadius: BorderRadius.circular(12),
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                  decoration: BoxDecoration(
                    color: Colors.red.withOpacity(0.05),
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(color: Colors.red.withOpacity(0.2)),
                  ),
                  child: Row(
                    children: [
                      Icon(Icons.logout, color: Colors.red[600], size: 20),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Text(
                          'Logout',
                          style: GoogleFonts.inter(
                            fontSize: 14,
                            fontWeight: FontWeight.w600,
                            color: Colors.red[600],
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          )
        else
          IconButton(
            onPressed: _handleLogout,
            icon: const Icon(Icons.logout, color: Colors.red),
          ),
      ],
    );
  }

  void _handleLogout() async {
    final authProvider = Provider.of<FirebaseAuthProvider>(context, listen: false);
    await authProvider.signOut();
    
    if (mounted) {
      Navigator.of(context).pushAndRemoveUntil(
        MaterialPageRoute(builder: (context) => const LoginScreen()),
        (route) => false,
      );
    }
  }
}

class NavigationItem {
  final IconData icon;
  final String label;
  final Widget screen;

  NavigationItem({
    required this.icon,
    required this.label,
    required this.screen,
  });
}
