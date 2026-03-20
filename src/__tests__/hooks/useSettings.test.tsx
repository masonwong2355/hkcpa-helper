import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import React from "react";
import { useSettings } from "@/hooks/useSettings";
import { CPDProvider, useCPDContext } from "@/contexts/CPDContext";
import { DEFAULT_SETTINGS } from "@/lib/types";
import { STORAGE_KEYS } from "@/lib/constants";

function createWrapper() {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return <CPDProvider>{children}</CPDProvider>;
  };
}

describe("useSettings", () => {
  describe("settings access", () => {
    it("should return default settings initially", () => {
      const { result } = renderHook(() => useSettings(), {
        wrapper: createWrapper(),
      });

      expect(result.current.settings).toEqual(DEFAULT_SETTINGS);
    });
  });

  describe("updateSettings", () => {
    it("should merge partial updates into current settings", () => {
      const { result } = renderHook(() => useSettings(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.updateSettings({ nonVerifiableCap: 45 });
      });

      expect(result.current.settings.nonVerifiableCap).toBe(45);
      // Other settings should remain unchanged
      expect(result.current.settings.memberType).toBe(
        DEFAULT_SETTINGS.memberType,
      );
      expect(result.current.settings.membershipStartDate).toBe(
        DEFAULT_SETTINGS.membershipStartDate,
      );
    });

    it("should update member type", () => {
      const { result } = renderHook(() => useSettings(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.updateSettings({ memberType: "practising" });
      });

      expect(result.current.settings.memberType).toBe("practising");
    });

    it("should update membership start date", () => {
      const { result } = renderHook(() => useSettings(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.updateSettings({
          membershipStartDate: "2024-06-01",
        });
      });

      expect(result.current.settings.membershipStartDate).toBe("2024-06-01");
    });

    it("should update cycle start year", () => {
      const { result } = renderHook(() => useSettings(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.updateSettings({ currentCycleStartYear: 2023 });
      });

      expect(result.current.settings.currentCycleStartYear).toBe(2023);
    });

    it("should support updating multiple settings at once", () => {
      const { result } = renderHook(() => useSettings(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.updateSettings({
          nonVerifiableCap: 50,
          memberType: "practising",
          currentCycleStartYear: 2022,
        });
      });

      expect(result.current.settings.nonVerifiableCap).toBe(50);
      expect(result.current.settings.memberType).toBe("practising");
      expect(result.current.settings.currentCycleStartYear).toBe(2022);
    });
  });

  describe("exportAllData", () => {
    it("should return a valid JSON string", () => {
      const { result } = renderHook(() => useSettings(), {
        wrapper: createWrapper(),
      });

      let exported: string;
      act(() => {
        exported = result.current.exportAllData();
      });

      expect(() => JSON.parse(exported!)).not.toThrow();
    });

    it("should include version, entries, settings, and exportedAt", () => {
      const { result } = renderHook(() => useSettings(), {
        wrapper: createWrapper(),
      });

      let exported: string;
      act(() => {
        exported = result.current.exportAllData();
      });

      const data = JSON.parse(exported!);
      expect(data).toHaveProperty("version");
      expect(data).toHaveProperty("entries");
      expect(data).toHaveProperty("settings");
      expect(data).toHaveProperty("exportedAt");
    });
  });

  describe("importAllData", () => {
    it("should load imported entries and settings into state", () => {
      const { result } = renderHook(() => useSettings(), {
        wrapper: createWrapper(),
      });

      const importJson = JSON.stringify({
        version: 1,
        entries: [
          {
            id: "imported-1",
            date: "2024-01-01",
            hours: 10,
            type: "verifiable",
            category: "technical",
            description: "Imported entry",
            createdAt: "2024-01-01T00:00:00.000Z",
          },
        ],
        settings: {
          ...DEFAULT_SETTINGS,
          nonVerifiableCap: 35,
        },
      });

      act(() => {
        result.current.importAllData(importJson);
      });

      expect(result.current.settings.nonVerifiableCap).toBe(35);
    });

    it("should throw on invalid JSON", () => {
      const { result } = renderHook(() => useSettings(), {
        wrapper: createWrapper(),
      });

      expect(() => {
        act(() => {
          result.current.importAllData("not valid json");
        });
      }).toThrow();
    });
  });

  describe("clearAll", () => {
    it("should reset entries and settings to defaults", () => {
      const { result } = renderHook(
        () => {
          const settings = useSettings();
          const context = useCPDContext();
          return { settings, context };
        },
        { wrapper: createWrapper() },
      );

      // Add some data first
      act(() => {
        result.current.context.dispatch({
          type: "ADD_ENTRY",
          entry: {
            id: "to-clear",
            date: "2024-01-01",
            hours: 5,
            type: "verifiable",
            category: "ethics",
            description: "Will be cleared",
            createdAt: "2024-01-01T00:00:00.000Z",
          },
        });
        result.current.settings.updateSettings({ nonVerifiableCap: 99 });
      });

      expect(result.current.settings.settings.nonVerifiableCap).toBe(99);

      act(() => {
        result.current.settings.clearAll();
      });

      expect(result.current.settings.settings).toEqual(DEFAULT_SETTINGS);
      expect(result.current.context.state.entries).toEqual([]);
    });

    it("should invoke clearAllData which removes localStorage keys", () => {
      const { result } = renderHook(
        () => {
          const settings = useSettings();
          const context = useCPDContext();
          return { settings, context };
        },
        { wrapper: createWrapper() },
      );

      // First add non-default data through the context so localStorage has entries
      act(() => {
        result.current.context.dispatch({
          type: "ADD_ENTRY",
          entry: {
            id: "temp",
            date: "2024-01-01",
            hours: 5,
            type: "verifiable",
            category: "ethics",
            description: "Temporary",
            createdAt: "2024-01-01T00:00:00.000Z",
          },
        });
        result.current.settings.updateSettings({ nonVerifiableCap: 99 });
      });

      // Verify the data is in context
      expect(result.current.context.state.entries).toHaveLength(1);
      expect(result.current.settings.settings.nonVerifiableCap).toBe(99);

      // Clear all -- calls clearAllData() then dispatches CLEAR_ALL
      act(() => {
        result.current.settings.clearAll();
      });

      // Context state should be reset
      expect(result.current.context.state.entries).toEqual([]);
      expect(result.current.settings.settings).toEqual(DEFAULT_SETTINGS);

      // After CLEAR_ALL, useEffect re-persists the reset state.
      // Entries should be empty array, and settings should be defaults.
      // The schema version key should have been removed by clearAllData().
      expect(localStorage.getItem(STORAGE_KEYS.SCHEMA_VERSION)).toBeNull();
    });
  });
});
