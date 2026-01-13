//
//  LiquidGlassTabBarViewManager.swift
//  bling
//
//  React Native View Manager for Liquid Glass Tab Bar
//  Combined SwiftUI view + ViewManager
//

import Foundation
import UIKit
import SwiftUI
import React

// MARK: - Tab Definition
enum LiquidTab: String, CaseIterable {
    case chats = "Chats"
    case radar = "Radar"
    case blings = "Blings"
    
    var symbol: String {
        switch self {
        case .chats: return "bubble.left.fill"
        case .radar: return "dot.radiowaves.left.and.right"
        case .blings: return "heart.fill"
        }
    }
    
    var actionSymbol: String {
        switch self {
        case .chats: return "plus"
        case .radar: return "wave.3.right"
        case .blings: return "heart.fill"
        }
    }
    
    var index: Int {
        Self.allCases.firstIndex(of: self) ?? 0
    }
    
    static func fromIndex(_ index: Int) -> LiquidTab {
        guard index >= 0 && index < allCases.count else { return .radar }
        return allCases[index]
    }
}

// MARK: - Blur Fade Effect
extension View {
    @ViewBuilder
    func blurFade(_ status: Bool) -> some View {
        self
            .compositingGroup()
            .blur(radius: status ? 0 : 10)
            .opacity(status ? 1 : 0)
    }
}

// MARK: - Main Tab Bar View
@available(iOS 26.0, *)
struct LiquidGlassTabBarContent: View {
    @Binding var activeTabIndex: Int
    var onTabChange: ((Int) -> Void)?
    var onActionPress: (() -> Void)?
    
    private var activeTab: LiquidTab {
        LiquidTab.fromIndex(activeTabIndex)
    }
    
    var body: some View {
        GlassEffectContainer(spacing: 10) {
            HStack(spacing: 10) {
                // Main tab bar section
                GeometryReader { geometry in
                    CustomLiquidTabBar(
                        size: geometry.size,
                        barTint: .gray.opacity(0.3),
                        activeTabIndex: $activeTabIndex,
                        onTabChange: onTabChange
                    ) { tab in
                        VStack(spacing: 3) {
                            Image(systemName: tab.symbol)
                                .font(.title3)
                            
                            Text(tab.rawValue)
                                .font(.system(size: 10))
                                .fontWeight(.medium)
                        }
                        .symbolVariant(.fill)
                        .frame(maxWidth: .infinity)
                    }
                    .glassEffect(.regular.interactive(), in: .capsule)
                }
                
                // Action button
                Button(action: {
                    onActionPress?()
                }) {
                    ZStack {
                        ForEach(LiquidTab.allCases, id: \.rawValue) { tab in
                            Image(systemName: tab.actionSymbol)
                                .font(.system(size: 22, weight: .medium))
                                .blurFade(activeTab == tab)
                        }
                    }
                    .frame(width: 55, height: 55)
                }
                .glassEffect(.regular.interactive(), in: .capsule)
                .animation(.smooth(duration: 0.55, extraBounce: 0), value: activeTabIndex)
            }
        }
        .frame(height: 55)
    }
}

// MARK: - Custom Tab Bar using UISegmentedControl
@available(iOS 26.0, *)
struct CustomLiquidTabBar<TabItemView: View>: UIViewRepresentable {
    var size: CGSize
    var activeTint: Color = .primary
    var inActiveTint: Color = .primary.opacity(0.45)
    var barTint: Color = .gray.opacity(0.2)
    @Binding var activeTabIndex: Int
    var onTabChange: ((Int) -> Void)?
    @ViewBuilder var tabItemView: (LiquidTab) -> TabItemView
    
    func makeCoordinator() -> Coordinator {
        Coordinator(parent: self)
    }
    
    func makeUIView(context: Context) -> UISegmentedControl {
        let items = LiquidTab.allCases.map(\.rawValue)
        let control = UISegmentedControl(items: items)
        control.selectedSegmentIndex = activeTabIndex
        
        // Convert Tab Item View into an image
        for (index, tab) in LiquidTab.allCases.enumerated() {
            let renderer = ImageRenderer(content: tabItemView(tab))
            renderer.scale = 2
            let image = renderer.uiImage
            control.setImage(image, forSegmentAt: index)
        }
        
        DispatchQueue.main.async {
            for subview in control.subviews {
                if subview is UIImageView && subview != control.subviews.last {
                    subview.alpha = 0
                }
            }
        }
        
        control.selectedSegmentTintColor = UIColor(barTint)
        control.setTitleTextAttributes([
            .foregroundColor: UIColor(activeTint)
        ], for: .selected)
        control.setTitleTextAttributes([
            .foregroundColor: UIColor(inActiveTint)
        ], for: .normal)
        
        control.addTarget(
            context.coordinator,
            action: #selector(context.coordinator.tabSelected(_:)),
            for: .valueChanged
        )
        return control
    }
    
    func updateUIView(_ uiView: UISegmentedControl, context: Context) {
        if uiView.selectedSegmentIndex != activeTabIndex {
            uiView.selectedSegmentIndex = activeTabIndex
        }
    }
    
    func sizeThatFits(_ proposal: ProposedViewSize, uiView: UISegmentedControl, context: Context) -> CGSize? {
        return size
    }
    
    class Coordinator: NSObject {
        var parent: CustomLiquidTabBar
        
        init(parent: CustomLiquidTabBar) {
            self.parent = parent
        }
        
        @objc func tabSelected(_ control: UISegmentedControl) {
            let newIndex = control.selectedSegmentIndex
            parent.activeTabIndex = newIndex
            parent.onTabChange?(newIndex)
        }
    }
}

// MARK: - UIKit Wrapper for SwiftUI View
@available(iOS 26.0, *)
class LiquidGlassTabBarUIView: UIView {
    private var hostingController: UIHostingController<LiquidGlassTabBarContent>?
    private var _activeTabIndex: Int = 1
    
    @objc var onTabChange: RCTDirectEventBlock?
    @objc var onActionPress: RCTDirectEventBlock?
    
    @objc var activeTabIndex: Int {
        get { return _activeTabIndex }
        set {
            guard _activeTabIndex != newValue else { return }
            _activeTabIndex = newValue
            updateHostingController()
        }
    }
    
    override init(frame: CGRect) {
        super.init(frame: frame)
        setupView()
    }
    
    required init?(coder: NSCoder) {
        super.init(coder: coder)
        setupView()
    }
    
    private func setupView() {
        backgroundColor = UIColor.clear
        updateHostingController()
    }
    
    private func updateHostingController() {
        // Remove old hosting controller
        hostingController?.view.removeFromSuperview()
        hostingController?.removeFromParent()
        
        // Create new SwiftUI view with binding
        let content = LiquidGlassTabBarContent(
            activeTabIndex: Binding(
                get: { [weak self] in self?._activeTabIndex ?? 1 },
                set: { [weak self] newValue in
                    self?._activeTabIndex = newValue
                    self?.onTabChange?(["tabIndex": newValue])
                }
            ),
            onTabChange: { [weak self] index in
                self?.onTabChange?(["tabIndex": index])
            },
            onActionPress: { [weak self] in
                self?.onActionPress?([:])
            }
        )
        
        let hostingController = UIHostingController(rootView: content)
        hostingController.view.backgroundColor = UIColor.clear
        hostingController.view.translatesAutoresizingMaskIntoConstraints = false
        
        addSubview(hostingController.view)
        
        NSLayoutConstraint.activate([
            hostingController.view.topAnchor.constraint(equalTo: topAnchor),
            hostingController.view.bottomAnchor.constraint(equalTo: bottomAnchor),
            hostingController.view.leadingAnchor.constraint(equalTo: leadingAnchor),
            hostingController.view.trailingAnchor.constraint(equalTo: trailingAnchor)
        ])
        
        self.hostingController = hostingController
    }
}

// MARK: - Fallback View for iOS < 26
class LiquidGlassTabBarFallbackView: UIView {
    @objc var onTabChange: RCTDirectEventBlock?
    @objc var onActionPress: RCTDirectEventBlock?
    @objc var activeTabIndex: Int = 1
    
    override init(frame: CGRect) {
        super.init(frame: frame)
        backgroundColor = UIColor.clear
    }
    
    required init?(coder: NSCoder) {
        super.init(coder: coder)
        backgroundColor = UIColor.clear
    }
}

// MARK: - React Native View Manager
@objc(LiquidGlassTabBarViewManager)
class LiquidGlassTabBarViewManager: RCTViewManager {
    
    override static func requiresMainQueueSetup() -> Bool {
        return true
    }
    
    override func view() -> UIView! {
        if #available(iOS 26.0, *) {
            return LiquidGlassTabBarUIView()
        } else {
            // Return fallback for older iOS versions
            return LiquidGlassTabBarFallbackView()
        }
    }
}
