//
//  CustomTabBar.swift
//  CustomGlassTabBar
//
//  Created by Balaji Venkatesh on 28/09/25.
//

import SwiftUI
import UIKit

struct CustomTabBar<TabItemView: View>: UIViewRepresentable {
    var size: CGSize
    var activeTint: Color = Color(red: 0.6, green: 0.4, blue: 0.9) // Purple/Violet
    var inActiveTint: Color = Color(white: 0.75) // Light gray
    var barTint: Color = .gray.opacity(0.2)
    @Binding var activeTab: CustomTab
    @ViewBuilder var tabItemView: (CustomTab) -> TabItemView
    
    func makeCoordinator() -> Coordinator {
        Coordinator(parent: self)
    }
    
    // Helper function to create tinted image
    private func createTintedImage(from view: some View, tintColor: Color) -> UIImage? {
        // First render the view as monochrome template
        let renderer = ImageRenderer(content: view)
        renderer.scale = 3
        guard let templateImage = renderer.uiImage else { return nil }
        
        // Convert to template if needed and tint it
        let uiColor = UIColor(tintColor)
        let size = templateImage.size
        
        return UIGraphicsImageRenderer(size: size).image { ctx in
            ctx.cgContext.setFillColor(uiColor.cgColor)
            ctx.cgContext.fill(CGRect(origin: .zero, size: size))
            templateImage.draw(in: CGRect(origin: .zero, size: size), blendMode: .destinationIn, alpha: 1.0)
        }
    }
    
    func makeUIView(context: Context) -> UISegmentedControl {
        let items = CustomTab.allCases.map(\.rawValue)
        let control = UISegmentedControl(items: items)
        control.selectedSegmentIndex = activeTab.index
        
        /// Converting Tab Item View into an image!
        for (index, tab) in CustomTab.allCases.enumerated() {
            let isActive = tab == activeTab
            let tintColor = isActive ? activeTint : inActiveTint
            let view = tabItemView(tab)
            
            if let tintedImage = createTintedImage(from: view, tintColor: tintColor) {
                control.setImage(tintedImage, forSegmentAt: index)
            }
        }
        
        DispatchQueue.main.async {
            for subview in control.subviews {
                if subview is UIImageView && subview != control.subviews.last {
                    /// It's a background Image View!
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
        
        control.addTarget(context.coordinator, action: #selector(context.coordinator.tabSelected(_:)), for: .valueChanged)
        return control
    }
    
    func updateUIView(_ uiView: UISegmentedControl, context: Context) {
        // Update selected segment index
        if uiView.selectedSegmentIndex != activeTab.index {
            uiView.selectedSegmentIndex = activeTab.index
        }
        
        // Update images with correct colors
        for (index, tab) in CustomTab.allCases.enumerated() {
            let isActive = tab == activeTab
            let tintColor = isActive ? activeTint : inActiveTint
            let view = tabItemView(tab)
            
            if let tintedImage = createTintedImage(from: view, tintColor: tintColor) {
                uiView.setImage(tintedImage, forSegmentAt: index)
            }
        }
        
        // Update text attributes
        uiView.setTitleTextAttributes([
            .foregroundColor: UIColor(activeTint)
        ], for: .selected)
        uiView.setTitleTextAttributes([
            .foregroundColor: UIColor(inActiveTint)
        ], for: .normal)
    }
    
    func sizeThatFits(_ proposal: ProposedViewSize, uiView: UISegmentedControl, context: Context) -> CGSize? {
        return size
    }
    
    class Coordinator: NSObject {
        var parent: CustomTabBar
        init(parent: CustomTabBar) {
            self.parent = parent
        }
        
        @objc func tabSelected(_ control: UISegmentedControl) {
            parent.activeTab = CustomTab.allCases[control.selectedSegmentIndex]
        }
    }
}

#Preview {
    ContentView()
}
