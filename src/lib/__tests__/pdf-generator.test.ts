import { describe, it, expect, vi, beforeEach } from "vitest";
import type { CycleCompliance, CPDEntry } from "../types";

// Mock jspdf and jspdf-autotable
const mockText = vi.fn();
const mockSetFontSize = vi.fn();
const mockSetFont = vi.fn();
const mockSetTextColor = vi.fn();
const mockAddPage = vi.fn();
const mockSetPage = vi.fn();
const mockGetNumberOfPages = vi.fn().mockReturnValue(1);
const mockSave = vi.fn();

const mockDoc = {
  text: mockText,
  setFontSize: mockSetFontSize,
  setFont: mockSetFont,
  setTextColor: mockSetTextColor,
  addPage: mockAddPage,
  setPage: mockSetPage,
  getNumberOfPages: mockGetNumberOfPages,
  save: mockSave,
  internal: {
    pageSize: {
      getWidth: () => 210,
      getHeight: () => 297,
    },
  },
  lastAutoTable: { finalY: 100 },
};

vi.mock("jspdf", () => {
  // Must use a regular function (not arrow) to be callable with `new`
  function MockJsPDF() {
    return mockDoc;
  }
  return { default: MockJsPDF };
});

vi.mock("jspdf-autotable", () => ({
  default: vi.fn((_doc: unknown, _opts: unknown) => {
    // Simulate setting lastAutoTable.finalY
    mockDoc.lastAutoTable = { finalY: 100 };
  }),
}));

function makeCompliance(
  overrides: Partial<CycleCompliance> = {},
): CycleCompliance {
  return {
    cycleStartYear: 2024,
    cycleEndYear: 2026,
    years: [
      {
        year: 2024,
        totalHours: 45,
        verifiableHours: 25,
        nonVerifiableHours: 20,
        requiredVerifiable: 20,
        isVerifiableCompliant: true,
      },
      {
        year: 2025,
        totalHours: 42,
        verifiableHours: 22,
        nonVerifiableHours: 20,
        requiredVerifiable: 20,
        isVerifiableCompliant: true,
      },
      {
        year: 2026,
        totalHours: 40,
        verifiableHours: 25,
        nonVerifiableHours: 15,
        requiredVerifiable: 20,
        isVerifiableCompliant: true,
      },
    ],
    totalHours: 127,
    totalVerifiable: 72,
    totalNonVerifiable: 55,
    requiredTotal: 120,
    nonVerifiableCap: 60,
    isNonVerifiableOverCap: false,
    isTotalCompliant: true,
    isFullyCompliant: true,
    ...overrides,
  };
}

function makeEntry(overrides: Partial<CPDEntry> = {}): CPDEntry {
  return {
    id: "entry-1",
    date: "2025-06-15",
    hours: 8,
    type: "verifiable",
    category: "technical",
    description: "Attended HKICPA technical seminar on HKFRS updates",
    createdAt: "2025-06-15T10:00:00Z",
    ...overrides,
  };
}

describe("generateCompliancePDF", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockDoc.lastAutoTable = { finalY: 100 };
    mockGetNumberOfPages.mockReturnValue(1);
  });

  it("should be importable and callable", async () => {
    const { generateCompliancePDF } = await import("../pdf-generator");
    expect(typeof generateCompliancePDF).toBe("function");
  });

  it("should create a PDF with correct title", async () => {
    const { generateCompliancePDF } = await import("../pdf-generator");
    const compliance = makeCompliance();
    generateCompliancePDF(compliance, []);

    // Title should be set
    expect(mockSetFontSize).toHaveBeenCalledWith(18);
    expect(mockText).toHaveBeenCalledWith(
      "HKICPA CPD Compliance Report",
      expect.any(Number),
      expect.any(Number),
      expect.objectContaining({ align: "center" }),
    );
  });

  it("should display cycle period", async () => {
    const { generateCompliancePDF } = await import("../pdf-generator");
    const compliance = makeCompliance({
      cycleStartYear: 2024,
      cycleEndYear: 2026,
    });
    generateCompliancePDF(compliance, []);

    expect(mockText).toHaveBeenCalledWith(
      "Rolling 3-Year Period: 2024 - 2026",
      expect.any(Number),
      expect.any(Number),
      expect.objectContaining({ align: "center" }),
    );
  });

  it("should show COMPLIANT status when fully compliant", async () => {
    const { generateCompliancePDF } = await import("../pdf-generator");
    const compliance = makeCompliance({ isFullyCompliant: true });
    generateCompliancePDF(compliance, []);

    expect(mockText).toHaveBeenCalledWith(
      "Overall Status: COMPLIANT",
      expect.any(Number),
      expect.any(Number),
    );
    // Green color for compliant
    expect(mockSetTextColor).toHaveBeenCalledWith(22, 163, 74);
  });

  it("should show NOT COMPLIANT status when not fully compliant", async () => {
    const { generateCompliancePDF } = await import("../pdf-generator");
    const compliance = makeCompliance({ isFullyCompliant: false });
    generateCompliancePDF(compliance, []);

    expect(mockText).toHaveBeenCalledWith(
      "Overall Status: NOT COMPLIANT",
      expect.any(Number),
      expect.any(Number),
    );
    // Red color for non-compliant
    expect(mockSetTextColor).toHaveBeenCalledWith(220, 38, 38);
  });

  it("should call autoTable for summary and annual breakdown", async () => {
    const autoTable = (await import("jspdf-autotable")).default;
    const { generateCompliancePDF } = await import("../pdf-generator");
    const compliance = makeCompliance();
    generateCompliancePDF(compliance, []);

    // Summary table + Annual Breakdown table (at minimum, possibly entries table too)
    expect(autoTable).toHaveBeenCalledTimes(2);
  });

  it("should call autoTable three times when entries exist within cycle", async () => {
    const autoTable = (await import("jspdf-autotable")).default;
    const { generateCompliancePDF } = await import("../pdf-generator");
    const compliance = makeCompliance();
    const entries: readonly CPDEntry[] = [makeEntry()];
    generateCompliancePDF(compliance, entries);

    // Summary + Annual + Entries detail = 3
    expect(autoTable).toHaveBeenCalledTimes(3);
  });

  it("should not render entries table for entries outside cycle", async () => {
    const autoTable = (await import("jspdf-autotable")).default;
    const { generateCompliancePDF } = await import("../pdf-generator");
    const compliance = makeCompliance({
      cycleStartYear: 2024,
      cycleEndYear: 2026,
    });
    const entries: readonly CPDEntry[] = [
      makeEntry({ date: "2020-01-01" }), // outside cycle
    ];
    generateCompliancePDF(compliance, entries);

    // Summary + Annual only = 2 (no entries in cycle)
    expect(autoTable).toHaveBeenCalledTimes(2);
  });

  it("should save with correct filename", async () => {
    const { generateCompliancePDF } = await import("../pdf-generator");
    const compliance = makeCompliance({
      cycleStartYear: 2024,
      cycleEndYear: 2026,
    });
    generateCompliancePDF(compliance, []);

    expect(mockSave).toHaveBeenCalledWith(
      "cpd-compliance-report-2024-2026.pdf",
    );
  });

  it("should add footer disclaimer to every page", async () => {
    const { generateCompliancePDF } = await import("../pdf-generator");
    mockGetNumberOfPages.mockReturnValue(2);
    const compliance = makeCompliance();
    generateCompliancePDF(compliance, []);

    // setPage should be called for each page
    expect(mockSetPage).toHaveBeenCalledWith(1);
    expect(mockSetPage).toHaveBeenCalledWith(2);
  });

  it("should truncate long descriptions to 60 characters", async () => {
    const autoTable = (await import("jspdf-autotable")).default;
    const { generateCompliancePDF } = await import("../pdf-generator");
    const compliance = makeCompliance();
    const longDesc = "A".repeat(100);
    const entries: readonly CPDEntry[] = [makeEntry({ description: longDesc })];
    generateCompliancePDF(compliance, entries);

    // Find the entries detail autoTable call (3rd call)
    const calls = (autoTable as ReturnType<typeof vi.fn>).mock.calls;
    const entriesCall = calls[2];
    if (entriesCall) {
      const body = entriesCall[1].body;
      const description = body[0][4]; // 5th column is description
      expect(description.length).toBeLessThanOrEqual(63); // 60 chars + '...'
      expect(description).toContain("...");
    }
  });

  it("should sort entries by date ascending", async () => {
    const autoTable = (await import("jspdf-autotable")).default;
    const { generateCompliancePDF } = await import("../pdf-generator");
    const compliance = makeCompliance();
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: "2", date: "2025-12-01", description: "Later entry" }),
      makeEntry({ id: "1", date: "2025-01-15", description: "Earlier entry" }),
    ];
    generateCompliancePDF(compliance, entries);

    const calls = (autoTable as ReturnType<typeof vi.fn>).mock.calls;
    const entriesCall = calls[2];
    if (entriesCall) {
      const body = entriesCall[1].body;
      expect(body[0][0]).toBe("2025-01-15");
      expect(body[1][0]).toBe("2025-12-01");
    }
  });
});
