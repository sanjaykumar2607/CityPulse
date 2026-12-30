# Cybersecurity | Sanjay Kumar Tummala

[Live portfolio](https://sanjaykumar2607.github.io/CyberSecurity/) · [Projects and labs](https://sanjaykumar2607.github.io/CyberSecurity/#practice) · [Experience and training](https://sanjaykumar2607.github.io/CyberSecurity/#community)

I use Wireshark to examine network traffic and Windows Event Viewer, Sysmon and Splunk to review endpoint activity in lab environments.

- [LAN traffic screenshot](https://drive.google.com/file/d/1qIqX9GfaFAdRUcTngLkrwFFdl7Od0L--/view) and [DHCP and ARP screenshot](https://drive.google.com/file/d/1LZS4ephjSci1M9IrKTK-pa0a542yrAoA/view)
- [Windows monitoring workflow illustration](https://sanjaykumar2607.github.io/networkportfolio/assets/images/security-projects/sp-02/security-workflow.svg)

## Add a project or lab

1. Publish your work at its own public HTTPS address.
2. [Edit content.js](https://github.com/sanjaykumar2607/CyberSecurity/edit/main/content.js). Paste the example below immediately after `work: [`, keeping the final comma.
3. Replace the title, summary and URL. Use `"project"` for a project or `"lab"` for an exercise. Save to main and check the [Pages deployment](https://github.com/sanjaykumar2607/CyberSecurity/actions).
4. Open the portfolio while signed out. Check the filter, the link and what visitors can see.

```js
{
  type: "project",
  title: "Project title",
  summary: "What you investigated, how you checked it and what you found.",
  url: "https://example.org/project/"
},
```

Cards appear in file order. The type controls the filter and default button label. No layout or build changes are needed. Optional fields go inside the same object.

| Field | Purpose |
| --- | --- |
| area | Short topic such as Packet analysis |
| tools | Array such as `["Wireshark", "GNS3"]` |
| icon | network, screen, pulse or logs |
| source | Public HTTPS source repository |
| label | Name the linked artifact, e.g. View report |
| notes | Extra context shown when a visitor expands the card |

Use public lab evidence and remove private details before publishing. Label diagrams and screenshots accurately. Keep individual volunteer cases out of the repository.

## Maintenance

Edit the introduction, contact links, volunteer entry and coursework in `content.js`. The layout lives in `index.html`, behavior in `portfolio.js`, and styles in `portfolio.css`. Open `index.html` to preview. GitHub Pages serves the root of main. Preserve the `#practice` and `#community` anchors used by the main portfolio.

The shield is an AI-generated illustration. Font licenses are included in [assets/fonts](assets/fonts/).
