import { PortfolioConst } from '../core/constants/constants';

export type FlutterTipSlideType = 'cover' | 'code' | 'takeaway';

export interface FlutterTipSlide {
  tabLabel: string;
  type: FlutterTipSlideType;
  heading: string;
  subheading?: string;
  description?: string;
  codeTitle?: string;
  code?: string;
  badgeLabel?: string;
  allowCopy?: boolean;
  points?: string[];
  accentBarColors?: string[];
  coverGradientColors?: string[];
}

export interface FlutterTipPost {
  id: string;
  numberLabel: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  summary: string;
  category: string;
  readTime: string;
  accent: string;
  initialLikes: number;
  commentsCount: number;
  repostsCount: number;
  viewsLabel: string;
  copyableCode: string;
  copyableCodeTitle: string;
  postUrl?: string;
  slides: FlutterTipSlide[];
  whyItMatters: string[];
  bonusSectionTitle: string;
  bonusIdeas: string[];
}

export const flutterTipPosts: FlutterTipPost[] = [
  {
    id: 'sizedbox_spacing',
    numberLabel: '01',
    shortTitle: 'Clean Spacing',
    title: 'Goodbye SizedBox, Hello Clean Flutter Spacing!',
    subtitle: 'Clean Up Your Flutter Layouts with This 1-Line Extension',
    summary:
      "We've all written SizedBox(height: 10) and SizedBox(width: 10) hundreds of times. With a minimal Dart extension on num, write 10.height or 20.width to keep your widget tree expressive, DRY, and readable.",
    category: 'Flutter · Dart Tip',
    readTime: '1 min read',
    accent: '#4F46E5',
    initialLikes: 343,
    commentsCount: 27,
    repostsCount: 19,
    viewsLabel: '21.6K views',
    postUrl: PortfolioConst.linkedInUrl,
    copyableCodeTitle: 'spacing_extension.dart',
    copyableCode: `extension SpacingExtension on num {
  /// Leaves given height of space
  Widget get height => SizedBox(height: toDouble());

  /// Leaves given width of space
  Widget get width => SizedBox(width: toDouble());
}`,
    slides: [
      {
        tabLabel: 'Cover',
        type: 'cover',
        heading: 'Goodbye\nSizedBox',
        subheading: 'Hello Clean\nFlutter Spacing!',
        badgeLabel: 'Carousel · 4 Slides',
      },
      {
        tabLabel: 'Before',
        type: 'code',
        heading: 'Before\nThe Usual Way',
        description:
          "It works... but it's repetitive, verbose, and clutters your code with extra lines just to add spacing.",
        codeTitle: 'layout_before.dart',
        badgeLabel: 'Verbose',
        code: `Column(
  children: [
    SizedBox(height: 20),
    FirstColumnWidget(),
    SizedBox(height: 10),
    SecondColumnWidget(),
    SizedBox(height: 25),
  ],
),
Row(
  children: [
    SizedBox(width: 10),
    FirstRowWidget(),
    SizedBox(width: 15),
    SecondRowWidget(),
  ],
),`,
      },
      {
        tabLabel: 'The Fix',
        type: 'code',
        heading: 'The Fix\nA Minimal Extension',
        description:
          "Let's clean it up with a simple Dart extension so Flutter layouts stay crisp and readable.",
        codeTitle: 'spacing_extension.dart',
        badgeLabel: '1-Line Fix',
        allowCopy: true,
        code: `extension SpacingExtension on num {
  /// Leaves given height of space
  Widget get height => SizedBox(height: toDouble());

  /// Leaves given width of space
  Widget get width => SizedBox(width: toDouble());
}`,
      },
      {
        tabLabel: 'After',
        type: 'code',
        heading: 'After\nExpressive Way',
        description:
          'Much cleaner! Fewer lines of boilerplate and the spacing intent of your layout is instantly clear.',
        codeTitle: 'layout_after.dart',
        badgeLabel: 'Clean & DRY',
        code: `Column(
  children: [
    20.height,
    FirstColumnWidget(),
    10.height,
    SecondColumnWidget(),
    25.height,
  ],
),
Row(
  children: [
    10.width,
    FirstRowWidget(),
    15.width,
    SecondRowWidget(),
  ],
),`,
      },
    ],
    whyItMatters: [
      'Makes spacing code short, sweet, and self-explanatory',
      'Reduces visual noise and improves layout clarity',
      "Keeps your widget tree DRY (Don't Repeat Yourself)",
      'Enhances maintainability in larger projects',
      'Speeds up UI development by eliminating repetitive typing',
    ],
    bonusSectionTitle: 'Bonus Ideas',
    bonusIdeas: [
      'Add .paddingAll, .paddingTop, and .paddingSymmetric for container padding',
      'Use Duration extensions like 500.ms or 2.seconds for animation timing',
      'Create responsive spacing extensions based on screen size',
      'Package and reuse these helpers across your Flutter projects',
    ],
  },
  {
    id: 'responsive_context',
    numberLabel: '02',
    shortTitle: 'Responsive UI',
    title: 'Ditch MediaQuery. Use Responsive like a pro.',
    subtitle: 'Forget MediaQuery clutter. Write context.isMobile & move on like a pro.',
    summary:
      'In Flutter, responsiveness often leads to repetitive MediaQuery calls across your codebase. Use a lightweight BuildContext extension for isMobile, isTablet, and isDesktop with zero packages.',
    category: 'Flutter · Responsive UI',
    readTime: '1 min read',
    accent: '#059669',
    initialLikes: 63,
    commentsCount: 1,
    repostsCount: 2,
    viewsLabel: '2.8K views',
    postUrl: PortfolioConst.linkedInUrl,
    copyableCodeTitle: 'responsive_extension.dart',
    copyableCode: `extension Responsive on BuildContext {
  double get width => MediaQuery.sizeOf(this).width;

  /// Mobile: width < 640
  bool get isMobile => width < 640;

  /// Tablet: 640 <= width < 1024
  bool get isTablet => width >= 640 && width < 1024;

  /// Desktop: width >= 1024
  bool get isDesktop => width >= 1024;
}`,
    slides: [
      {
        tabLabel: 'Cover',
        type: 'cover',
        heading: 'Build Fully\nResponsive',
        subheading: 'UIs with Just\nDart',
        badgeLabel: 'Carousel · 4 Slides',
        accentBarColors: ['#D97706', '#22C55E'],
      },
      {
        tabLabel: 'Extension',
        type: 'code',
        heading: 'Clean & Direct',
        description:
          'Lightweight Dart extension on BuildContext for responsive Flutter apps — clean, package-free device checks.',
        codeTitle: 'responsive_extension.dart',
        badgeLabel: 'Package-Free',
        allowCopy: true,
        code: `extension Responsive on BuildContext {
  double get width => MediaQuery.sizeOf(this).width;

  /// Mobile: width < 640
  bool get isMobile => width < 640;

  /// Tablet: 640 <= width < 1024
  bool get isTablet => width >= 640 && width < 1024;

  /// Desktop: width >= 1024
  bool get isDesktop => width >= 1024;
}`,
      },
      {
        tabLabel: 'Usage',
        type: 'code',
        heading: 'Usage',
        description:
          'Easily switch between mobile, tablet, and desktop layouts using clean Dart logic.',
        codeTitle: 'responsive_example.dart',
        badgeLabel: 'Expressive',
        code: `class ResponsiveExample extends StatelessWidget {
  const ResponsiveExample({super.key});

  @override
  Widget build(BuildContext context) {
    final isDesktop = context.isDesktop;
    final isTablet = context.isTablet;
    final isMobile = context.isMobile;
    // Responsive font size
    double fontSize = isMobile ? 14 : isTablet ? 18 : 24;
    return Container(
      width: isDesktop ? 300 : 600,
      height: isDesktop ? 500 : 800,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(isDesktop ? 16 : 8),
      ),
      alignment: Alignment.center,
      child: Text('Responsive Widget', style: TextStyle(fontSize: fontSize)),
    );
  }
}`,
      },
      {
        tabLabel: 'Takeaway',
        type: 'takeaway',
        heading: 'Learned something?',
        subheading: "Let's make Flutter development cleaner, smarter, and future-ready.",
        badgeLabel: 'fazilkp.in',
        points: [
          'Clean and readable across your entire widget tree',
          'Easy to scale across Mobile, Tablet & Desktop',
          'Focused on great UI, not screen-size boilerplate',
        ],
      },
    ],
    whyItMatters: [
      'Makes your UI code more readable and maintainable',
      'Ensures a consistent experience across Mobile, Tablet & Desktop',
      'Promotes clean architecture and smart development practices',
      'Saves development time and reduces bugs in layout handling',
      'Helps Flutter teams write production-ready code with less effort',
    ],
    bonusSectionTitle: 'My Proposal to You',
    bonusIdeas: [
      'Use this BuildContext extension approach in your next Flutter project',
      'Replace manual MediaQuery width checks with context.isMobile, isTablet & isDesktop',
      'Encourage your team to adopt cleaner practices for responsive UI',
      'Share your thoughts or improvements — let’s build together!',
    ],
  },
  {
    id: 'hook_widget_breakup',
    numberLabel: '03',
    shortTitle: 'HookWidget',
    title: "I'm Breaking Up with StatefulWidget — And You Should Too!",
    subtitle: 'Meet HookWidget — the clean, reactive, UI-focused companion your Flutter code has been waiting for.',
    summary:
      'Say goodbye to repetitive initState, setState, and dispose boilerplate. Use HookWidget & HookConsumerWidget for local UI state while Riverpod or Bloc powers app-wide logic.',
    category: 'Flutter · Hooks & Riverpod',
    readTime: '2 min read',
    accent: '#0284C7',
    initialLikes: 75,
    commentsCount: 3,
    repostsCount: 2,
    viewsLabel: '4.2K views',
    postUrl: PortfolioConst.linkedInUrl,
    copyableCodeTitle: 'counter_hook.dart',
    copyableCode: `class CounterPage extends HookConsumerWidget {
  const CounterPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final count = useState(0);

    useEffect(() {
      debugPrint('Mounted!');
      return null;
    }, const []);

    return Scaffold(
      body: Center(child: Text('Count: \${count.value}')),
      floatingActionButton: FloatingActionButton(
        onPressed: () => count.value++,
        child: const Icon(Icons.add),
      ),
    );
  }
}`,
    slides: [
      {
        tabLabel: 'Cover',
        type: 'cover',
        heading: "I'm Breaking Up\nWith\nStatefulWidget 💔",
        subheading: 'And You Should Too!',
        badgeLabel: 'Carousel · 6 Slides',
        coverGradientColors: ['#0369A1', '#0284C7', '#38BDF8'],
      },
      {
        tabLabel: 'Before',
        type: 'code',
        heading: 'Before · StatefulWidget',
        description:
          'Two classes plus initState, setState, and manual lifecycle wiring just for a simple counter.',
        codeTitle: 'counter_stateful.dart',
        badgeLabel: 'Boilerplate',
        code: `class CounterPage extends StatefulWidget {
  @override
  _CounterPageState createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  int _count = 0;

  @override
  void initState() {
    super.initState();
    print('CounterPage mounted');
  }

  void _increment() {
    setState(() {
      _count++;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Stateful Counter')),
      body: Center(
        child: Text('Count: $_count', style: TextStyle(fontSize: 24)),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _increment,
        child: Icon(Icons.add),
      ),
    );
  }
}`,
      },
      {
        tabLabel: 'Setup',
        type: 'code',
        heading: 'Quick Setup',
        description:
          'Add flutter_hooks and hooks_riverpod to your pubspec.yaml for clean UI lifecycles and reactive state.',
        codeTitle: 'pubspec.yaml',
        badgeLabel: '2 Packages',
        allowCopy: true,
        code: `dependencies:
  flutter_hooks: ^latest_version
  hooks_riverpod: ^latest_version`,
      },
      {
        tabLabel: 'HookWidget',
        type: 'code',
        heading: 'After · Clean HookWidget',
        description:
          'Local UI state with useState and mount lifecycle with useEffect — all in one concise build method.',
        codeTitle: 'counter_hook.dart',
        badgeLabel: 'Clean UI',
        allowCopy: true,
        code: `class CounterPage extends HookWidget {
  @override
  Widget build(BuildContext context) {
    final count = useState(0);

    useEffect(() {
      print('Mounted!');
      return null;
    }, []);

    return Scaffold(
      body: Center(child: Text('Count: \${count.value}')),
      floatingActionButton: FloatingActionButton(
        onPressed: () => count.value++,
        child: Icon(Icons.add),
      ),
    );
  }
}`,
      },
      {
        tabLabel: 'Bonus',
        type: 'code',
        heading: 'Bonus · hooks_riverpod',
        description:
          'Combine local hooks with shared Riverpod providers seamlessly using HookConsumerWidget.',
        codeTitle: 'counter_hook_consumer.dart',
        badgeLabel: 'Shared State',
        allowCopy: true,
        code: `final counterProvider = StateProvider<int>((ref) => 0);

class CounterPage extends HookConsumerWidget {
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final count = ref.watch(counterProvider);

    return Scaffold(
      body: Center(child: Text('Count: $count')),
      floatingActionButton: FloatingActionButton(
        onPressed: () => ref.read(counterProvider.notifier).state++,
        child: Icon(Icons.add),
      ),
    );
  }
}`,
      },
      {
        tabLabel: 'Proposal',
        type: 'takeaway',
        heading: 'My Proposal To You',
        subheading: "Let's build smarter, not harder — cleaner widgets at a glance.",
        badgeLabel: 'fazilkp.in',
        points: [
          'Use HookWidget or HookConsumerWidget for local UI state & hooks',
          'Use Riverpod, Bloc, or Provider for app-wide business logic',
          'Write less, do more — say goodbye to initState & dispose clutter',
        ],
      },
    ],
    whyItMatters: [
      'flutter_hooks: Cleaner UI logic with less boilerplate',
      'hooks_riverpod: Reactive state management with hooks',
      'Ideal for widget-level local state (counters, controllers, animations)',
      'Faster onboarding for teams — widget logic is simpler to follow',
      'Produces clean, scalable, and testable Flutter architecture',
    ],
    bonusSectionTitle: 'My Proposal to You',
    bonusIdeas: [
      'Use HookWidget or HookConsumerWidget for UI-level state and lifecycle hooks',
      'Use Riverpod, Bloc, or Provider for business logic, shared state, and data flow',
      'Write less, do more — eliminate repetitive initState, dispose, and setState boilerplate',
      'Combine hooks + Riverpod for clean, scalable, production-ready Flutter apps',
    ],
  },
  {
    id: 'media_query_extension',
    numberLabel: '04',
    shortTitle: 'Context Size',
    title: 'Stop Using Ugly MediaQuery Code!',
    subtitle: 'Say Hello to Cleaner Flutter Code with One Simple Extension',
    summary:
      'Tired of writing MediaQuery.of(context).size.width over and over? With one simple BuildContext extension, call context.width() and context.height() anywhere — no clutter, no boilerplate.',
    category: 'Flutter · Clean Code',
    readTime: '1 min read',
    accent: '#9333EA',
    initialLikes: 220,
    commentsCount: 15,
    repostsCount: 17,
    viewsLabel: '19.7K views',
    postUrl: PortfolioConst.linkedInUrl,
    copyableCodeTitle: 'context_extensions.dart',
    copyableCode: `extension ContextExtensions on BuildContext {
  double width() => MediaQuery.sizeOf(this).width;
  double height() => MediaQuery.sizeOf(this).height;
}`,
    slides: [
      {
        tabLabel: 'Cover',
        type: 'cover',
        heading: 'Stop Using Ugly\nMediaQuery\nCode!',
        subheading: 'Say Hello to Cleaner Flutter Code\nwith One Simple Extension',
        badgeLabel: 'Carousel · 4 Slides',
        accentBarColors: ['#FBBF24', '#FDE68A'],
        coverGradientColors: ['#7E22CE', '#B45309', '#E11D48'],
      },
      {
        tabLabel: 'Extension',
        type: 'code',
        heading: 'One Simple Extension',
        description:
          'Call context.width() and context.height() from anywhere — less boilerplate, cleaner layouts.',
        codeTitle: 'context_extensions.dart',
        badgeLabel: 'Clean Helper',
        allowCopy: true,
        code: `extension ContextExtensions on BuildContext {
  double width() => MediaQuery.sizeOf(this).width;
  double height() => MediaQuery.sizeOf(this).height;
}`,
      },
      {
        tabLabel: 'Before',
        type: 'code',
        heading: 'Before · The Redundant Method',
        description:
          'Using MediaQuery for screen dimensions is repetitive and clutters the widget tree.',
        codeTitle: 'before_media_query.dart',
        badgeLabel: 'Verbose',
        code: `SizedBox(
  width: MediaQuery.of(context).size.width,
  height: MediaQuery.of(context).size.height,
  child: Text("Before: The Redundant Method We've All Used"),
);`,
      },
      {
        tabLabel: 'After',
        type: 'code',
        heading: 'After · Simplify Layout Code',
        description:
          'Use context.width() and context.height() to replace MediaQuery calls cleanly.',
        codeTitle: 'after_context_size.dart',
        badgeLabel: 'Readable',
        code: `SizedBox(
  width: context.width(),
  height: context.height(),
  child: Text("After Simplify Your Flutter Layout Code"),
);`,
      },
    ],
    whyItMatters: [
      "Clean code isn't just about aesthetics — it improves readability, maintainability, and velocity",
      'Eliminates repetitive MediaQuery.of(context).size calls across your widget tree',
      'Uses MediaQuery.sizeOf(this) under the hood for cleaner, efficient sizing',
      "Small wins like this add up to a codebase that's easier to scale and collaborate on",
    ],
    bonusSectionTitle: 'Quick Takeaways',
    bonusIdeas: [
      'Before: MediaQuery.of(context).size.width — verbose and harder to scan',
      'After: context.width() and context.height() — short, readable, and consistent',
      'Pair with context.isMobile, isTablet, and isDesktop for complete responsive ergonomics',
    ],
  },
  {
    id: 'gorouter_vs_navigator',
    numberLabel: '05',
    shortTitle: 'GoRouter vs Nav',
    title: 'GoRouter vs Navigator in Flutter',
    subtitle: 'Should you use the built-in Navigator or switch to GoRouter? Here is the breakdown.',
    summary:
      'Navigator 1.0 is simple for small apps and prototypes, while GoRouter brings centralized routes, deep linking, nested navigation, auth guards, and seamless Flutter Web URL sync.',
    category: 'Flutter · Routing',
    readTime: '2 min read',
    accent: '#6D28D9',
    initialLikes: 74,
    commentsCount: 5,
    repostsCount: 3,
    viewsLabel: '3.9K views',
    postUrl: PortfolioConst.linkedInUrl,
    copyableCodeTitle: 'go_router_example.dart',
    copyableCode: `final router = GoRouter(
  routes: [
    GoRoute(
      name: 'home',
      path: '/',
      builder: (context, state) => HomeScreen(),
    ),
  ],
);

// Navigate cleanly from anywhere:
context.goNamed('home');`,
    slides: [
      {
        tabLabel: 'Cover',
        type: 'cover',
        heading: 'GoRouter\nVS\nNavigator',
        subheading: 'Clean, Scalable Flutter Routing',
        badgeLabel: 'Carousel · 4 Slides',
        coverGradientColors: ['#090710', '#2E1065', '#6D28D9'],
      },
      {
        tabLabel: 'Navigator',
        type: 'code',
        heading: "1 · Flutter's Navigator",
        description:
          'Simple, straightforward, and great for small projects & quick prototypes.',
        codeTitle: 'navigator_push.dart',
        badgeLabel: 'Navigator 1.0',
        code: `Navigator.push(
  context,
  MaterialPageRoute(builder: (context) => HomeScreen()),
);`,
      },
      {
        tabLabel: 'GoRouter',
        type: 'code',
        heading: '2 · GoRouter',
        description:
          'Powerful, scalable, and designed for modern apps with deep linking, nested routes, and web support.',
        codeTitle: 'go_router_nav.dart',
        badgeLabel: 'Recommended',
        allowCopy: true,
        code: `context.goNamed('home');`,
      },
      {
        tabLabel: 'Takeaway',
        type: 'takeaway',
        heading: 'Why I Prefer GoRouter',
        subheading: 'Officially recommended by Flutter — built on Navigator 2.0, way easier to use.',
        badgeLabel: 'fazilkp.in',
        points: [
          'Centralized, clean route management & effortless nested routes',
          'Built-in deep linking, web URL sync & automatic 404 handling',
          'Smooth custom transitions, auth guards & better SEO',
        ],
      },
    ],
    whyItMatters: [
      'Centralized, clean route management & easier scaling as the app grows',
      'Built-in deep linking, web URL synchronization, and better SEO',
      'Handles navigation guards (auth checks), nested routes, and redirection',
      'Automatic error and 404 page handling with smooth custom transitions',
      'Officially recommended by the Flutter team with strong community support',
    ],
    bonusSectionTitle: 'When to Choose What',
    bonusIdeas: [
      'Simple app or prototype → Just use Navigator 1.0 (no need to overcomplicate)',
      'Modern mobile + Flutter Web app → GoRouter for clean declarative routing',
      'Type-safe generated routes → Consider AutoRoute (with build_runner)',
      'Complex modular web app → Explore Beamer',
    ],
  },
  {
    id: 'smart_expand_widget',
    numberLabel: '06',
    shortTitle: 'SmartExpand',
    title: 'Make Responsive Flutter Layouts Cleaner with SmartExpand',
    subtitle: 'Wrap your child with Expanded only when needed — zero conditional clutter.',
    summary:
      'Conditionally wrapping widgets in Expanded for mobile vs desktop duplicates entire subtrees. SmartExpand adds an enableExpand flag so one widget handles both layouts cleanly.',
    category: 'Flutter · Open Source',
    readTime: '2 min read',
    accent: '#16A34A',
    initialLikes: 119,
    commentsCount: 6,
    repostsCount: 4,
    viewsLabel: '9.9K views',
    postUrl: PortfolioConst.flutterIssueUrl,
    copyableCodeTitle: 'smart_expand.dart',
    copyableCode: `class SmartExpand extends StatelessWidget {
  final Widget child;
  final bool enableExpand;
  final int flex;

  const SmartExpand({
    super.key,
    required this.child,
    this.enableExpand = true,
    this.flex = 1,
  });

  @override
  Widget build(BuildContext context) {
    return enableExpand ? Expanded(flex: flex, child: child) : child;
  }
}`,
    slides: [
      {
        tabLabel: 'Cover',
        type: 'cover',
        heading: 'Make Responsive\nFlutter Layouts\nCleaner!',
        subheading: 'SmartExpand',
        badgeLabel: 'Carousel · 4 Slides',
        accentBarColors: ['#B48A10', '#16A34A'],
        coverGradientColors: ['#141416', '#1E2228', '#111317'],
      },
      {
        tabLabel: 'Widget',
        type: 'code',
        heading: 'Say hello to SmartExpand',
        description:
          'A simple utility widget that wraps your child with Expanded only when needed.',
        codeTitle: 'smart_expand.dart',
        badgeLabel: 'Reusable',
        allowCopy: true,
        code: `class SmartExpand extends StatelessWidget {
  final Widget child;
  final bool enableExpand;
  final int flex;

  const SmartExpand({super.key, required this.child, this.enableExpand = true, this.flex = 1});

  @override
  Widget build(BuildContext context) {
    return enableExpand ? Expanded(flex: flex, child: child) : child;
  }
}`,
      },
      {
        tabLabel: 'Before',
        type: 'code',
        heading: 'Before · Repetitive & Messy',
        description:
          'Conditional logic like isMobile ? Expanded(...) : ... duplicates child trees and gets messy fast.',
        codeTitle: 'before_conditional_expand.dart',
        badgeLabel: 'Duplicated',
        code: `Row(
  children: [
    isMobile
        ? Expanded(
            flex: 2,
            child: Column(
              children: [
                Text("User Info"),
                SomeCustomWidget(),
              ],
            ),
          )
        : Column(
            children: [
              Text("User Info"),
              SomeCustomWidget(),
            ],
          ),
    const SizedBox(width: 10),
    AnotherWidget(),
  ],
);`,
      },
      {
        tabLabel: 'After',
        type: 'code',
        heading: 'After · Clean & Reusable',
        description: 'One widget handles both scenarios — cleaner, reusable, and scalable.',
        codeTitle: 'after_smart_expand.dart',
        badgeLabel: 'Clean UI',
        code: `Row(
  children: [
    SmartExpand(
      enableExpand: isMobile,
      flex: 2,
      child: Column(
        children: [
          Text("User Info"),
          SomeCustomWidget(),
        ],
      ),
    ),
    const SizedBox(width: 10),
    AnotherWidget(),
  ],
);`,
      },
    ],
    whyItMatters: [
      'Write one layout codebase for both mobile and desktop',
      'Eliminate repetitive if (isMobile) ... Expanded(...) blocks',
      'Keep your widget trees cleaner and more maintainable',
      'Improve readability in responsive layouts',
    ],
    bonusSectionTitle: 'Flutter Core Proposal',
    bonusIdeas: [
      'Proposed to the Flutter team as Conditional Layout Wrapping (Issue #168365)',
      'Drop-in widget: SmartExpand(enableExpand: isMobile, child: MyWidget())',
      'Supports custom flex values while preserving the non-expanded child directly',
    ],
  },
];
