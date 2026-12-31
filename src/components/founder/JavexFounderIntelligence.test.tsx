import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import JavexFounderIntelligence, {
  JavexMobileDisclosure,
} from "./JavexFounderIntelligence";

describe("Javex Founder Intelligence placeholder", () => {
  it("exposes the expanded desktop panel and planned integration status", () => {
    const markup = renderToStaticMarkup(
      createElement(JavexFounderIntelligence, {
        collapsed: false,
      }),
    );

    expect(markup).toContain('id="javex-desktop-content"');
    expect(markup).toContain("Planned integration");
    expect(markup).toContain("No answers are generated here.");
    expect(markup).not.toContain('id="javex-desktop-content" hidden=""');
  });

  it("keeps collapsed desktop content hidden and conversation controls disabled", () => {
    const desktopMarkup = renderToStaticMarkup(
      createElement(JavexFounderIntelligence, {
        collapsed: true,
      }),
    );
    const mobileMarkup = renderToStaticMarkup(
      createElement(JavexMobileDisclosure),
    );

    expect(desktopMarkup).toContain('id="javex-desktop-content"');
    expect(desktopMarkup).toMatch(/<aside[^>]*hidden=""/);
    expect(mobileMarkup).toContain("<details");
    expect(mobileMarkup).not.toContain("<details open=");
    expect(mobileMarkup).toContain('aria-label="Message Javex Founder Intelligence"');
    expect(mobileMarkup).toContain('aria-label="Message Javex Founder Intelligence" disabled=""');
    expect(mobileMarkup).toContain("<button type=\"button\" disabled=\"\"");
    expect(mobileMarkup).toContain("AI integration is planned.");
  });
});
