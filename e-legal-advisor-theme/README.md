# E-Legal Advisor — WordPress Theme Package

This is a premium, high-fidelity, and fully responsive WordPress theme. It has been custom-developed to mirror the design, styling, typography, and functional capabilities of the E-Legal Advisor website.

## 🌟 Premium Features Packaged:
1. **Nameplate Typography**: Loads the beautiful `Cinzel Decorative`, `Playfair Display`, `Libre Baskerville`, and `Inter` font sets.
2. **Editorial Bento Grid**: Home page layout automatically presents featured articles, recent updates, and categorized bento sections for Loans & Scholarships dynamically!
3. **Sticky Header Nav**: Integrates WordPress menus (`Appearance > Menus`) to swap and organize categories on the fly.
4. **Interactive Reading Progress Bar**: Tracks client-side reading depth at the top of the browser screen on article view.
5. **Dynamic Table of Contents (ToC)**:
   - *Desktop*: Sticky sidebar tracker in the left margin.
   - *Mobile/Tablet*: Accessible Floating Action Button (FAB) that opens a sliding directory drawer.
   - *Engine*: Automatically parses standard WordPress post content headers (`<h2>` and `<h3>`) to construct links with active scroll highlights.
6. **Social Share Prompts**: Injected social share triggers (Twitter, LinkedIn, Facebook, and Clipboard Link Copy) styled with micro-interactions.
7. **Exit-Intent Newsletter Modal**: Detects mouse-leaving speeds (desktop) or quick scroll-back actions (mobile) to trigger a beautiful newsletter subscription modal. Saves emails via WordPress AJAX options!

---

## 🛠️ Installation Guide:

### Step 1: Compress the Theme Folder
Navigate to your theme directory and zip the `e-legal-advisor-theme` folder:
- **Mac**: Right-click on the `e-legal-advisor-theme` directory and click **"Compress 'e-legal-advisor-theme'"** to produce a `e-legal-advisor-theme.zip` file.
- **Windows**: Right-click the folder, go to **"Send to"**, and select **"Compressed (zipped) folder"**.
- **Linux / Terminal**:
  ```bash
  zip -r elegal-advisor-theme.zip e-legal-advisor-theme
  ```

### Step 2: Upload to WordPress
1. Log in to your WordPress Dashboard (`/wp-admin`).
2. Go to **Appearance > Themes**.
3. Click the **Add New Theme** button at the top, then click **Upload Theme**.
4. Choose the zipped `e-legal-advisor-theme.zip` file you created in Step 1.
5. Click **Install Now** and then click **Activate**.

---

## ⚙️ Customization & Setup:

### 1. Assign Menus
To assign categories to your top navigation bar:
- Go to **Appearance > Menus**.
- Create a new menu, add your categories (e.g., *Loans*, *Insurance*, *Scholarships*, *Travel Cards*), and check the **Primary Navigation Menu** setting before saving.

### 2. Configure Sidebars & Footers
- Go to **Appearance > Widgets**.
- Drag and drop standard WordPress widgets into the **Sidebar**, **Footer Column 1**, and **Footer Column 2** widget compartments to populate columns.

### 3. Review Subscribers
All newsletter signups from the exit-intent popup and footer are securely processed via WordPress AJAX and stored inside your WordPress options.
You can view or fetch your subscribers list using a quick database hook, or easily plug a CRM like Mailchimp or HubSpot using standard WordPress actions!

---

*Compiled with pride by Google AI Studio Build.*
