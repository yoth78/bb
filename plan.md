# Update Website Color Scheme to Blue, Black, and Green

The goal is to rebrand the AddisTech website using a professional palette of blue, black, and green.

## 1. Theme Configuration (src/index.css)
- Update CSS variables to include custom shades for Blue, Black, and Green if needed.
- Define `--primary` as Blue, `--secondary` as Green, and ensure `--foreground` and `--background` align with the Black/White/Gray scale.

## 2. Component Updates (src/components/SiteComponents.tsx)
- **Navbar**: Update the logo background to a Blue/Green gradient or solid Blue. Update link hover states to Green.
- **Footer**: Ensure the background is solid Black. Update link hovers to Green.
- **PageHero**: Adjust overlays to use Blue/Black gradients with Green highlights.
- **SectionHeader**: Refine text colors to ensure high contrast against Black backgrounds.

## 3. Page Updates
- **Home.tsx**:
    - Hero: Use a Blue-to-Black gradient overlay.
    - Buttons: Use Blue for primary, Green for secondary/alternate.
    - Icons/Cards: Use Green for icons and Blue for hover states.
    - Stats: Use a Green background instead of Blue to add variety.
- **Services.tsx**: Update card accents and icons to use the Blue/Green palette.
- **Products.tsx**: Highlight product categories using Blue and Green badges.
- **About.tsx**: Use Black backgrounds for certain sections with Blue/Green text accents.
- **Contact.tsx**: Update form focus states to Blue and submit buttons to Green.

## 4. Visual Consistency
- Ensure all "blue-600" instances are reviewed and balanced with "green-600" and "black".
- Maintain accessibility by checking contrast ratios (especially Green on Black/White).
