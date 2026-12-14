"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { COMPANY_INFO } from "@/data/company";
import { trackAnalyticsEvent } from "@/lib/analytics";

export function LiveChatWidget() {
  const [hasOpened, setHasOpened] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevOverflowRef = useRef<{ body: string; html: string; locked: boolean }>({
    body: "",
    html: "",
    locked: false,
  });

  const embedOrigin = (() => {
    try {
      return new URL(COMPANY_INFO.webstore.aiAgentEmbedUrl).origin;
    } catch {
      return "*";
    }
  })();

  const syncViewportToEmbed = (mobile: boolean) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      { source: "antbuildz-ai-host", action: "viewport", mobile },
      embedOrigin
    );
  };

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const applyMatch = (matches: boolean) => {
      setIsMobile(matches);
      if (matches) {
        setIsExpanded(false);
      }
      syncViewportToEmbed(matches);
    };

    const onChange = (e: MediaQueryListEvent) => applyMatch(e.matches);
    const rafId = window.requestAnimationFrame(() => applyMatch(mq.matches));
    mq.addEventListener?.("change", onChange);
    return () => {
      window.cancelAnimationFrame(rafId);
      mq.removeEventListener?.("change", onChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const shouldLock = isOpen && (isMobile || isExpanded);
    if (shouldLock && !prevOverflowRef.current.locked) {
      prevOverflowRef.current = {
        body: document.body.style.overflow,
        html: document.documentElement.style.overflow,
        locked: true,
      };
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else if (!shouldLock && prevOverflowRef.current.locked) {
      document.body.style.overflow = prevOverflowRef.current.body;
      document.documentElement.style.overflow = prevOverflowRef.current.html;
      prevOverflowRef.current.locked = false;
    }
  }, [isOpen, isMobile, isExpanded]);

  useEffect(() => {
    return () => {
      if (prevOverflowRef.current.locked) {
        document.body.style.overflow = prevOverflowRef.current.body;
        document.documentElement.style.overflow = prevOverflowRef.current.html;
        prevOverflowRef.current.locked = false;
      }
    };
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      if (!event.data || event.data.source !== "antbuildz-ai-embed") return;

      if (event.data.action === "close") {
        setIsOpen(false);
        setIsExpanded(false);
        openBtnRef.current?.focus();
      } else if (event.data.action === "set-expanded") {
        setIsExpanded(Boolean(event.data.expanded));
      } else if (event.data.action === "ready") {
        syncViewportToEmbed(isMobile);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        setIsExpanded(false);
        openBtnRef.current?.focus();
      }
    };

    window.addEventListener("message", onMessage);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("message", onMessage);
      document.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, isMobile]);

  const handleOpen = () => {
    setHasOpened(true);
    setIsOpen(true);
    trackAnalyticsEvent("live_chat_open", {
      event_category: "ai_chat",
      ui_location: "floating_widget",
      page_path: typeof window !== "undefined" ? window.location.pathname : "/",
    });
    requestAnimationFrame(() => {
      syncViewportToEmbed(isMobile);
      iframeRef.current?.focus();
    });
  };

  const fullscreenPanel = isMobile || isExpanded;

  return (
    <div
      data-antbuildz-ai-widget
      className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6"
    >
      {!isOpen && (
        <button
          ref={openBtnRef}
          type="button"
          data-antbuildz-ai-open
          onClick={handleOpen}
          aria-expanded={false}
          className="group flex items-center gap-2.5 rounded-full border-2 border-[#DC251D] bg-white p-1.5 shadow-[0_14px_38px_rgba(15,23,42,0.22)] transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC251D] sm:pr-4"
        >
          <span className="sr-only">Live Chat Equipment AI</span>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 p-1.5">
            <Image
              src={COMPANY_INFO.logoPath}
              alt=""
              width={2233}
              height={964}
              className="h-auto w-full object-contain"
            />
          </span>
          <span aria-hidden="true" className="hidden text-left sm:block">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#B91C1C]">
              Live Chat
            </span>
            <span className="block text-xs font-semibold text-slate-950">
              Equipment AI
            </span>
          </span>
        </button>
      )}

      {hasOpened && (
        <div
          data-antbuildz-ai-panel
          data-expanded={String(isExpanded)}
          hidden={!isOpen}
          className={
            fullscreenPanel
              ? "fixed inset-0 z-50 h-dvh w-screen overflow-hidden bg-white"
              : "fixed bottom-6 right-6 z-50 h-[min(700px,calc(100vh-48px))] w-[min(420px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.28)]"
          }
        >
          <iframe
            ref={iframeRef}
            src={COMPANY_INFO.webstore.aiAgentEmbedUrl}
            title={COMPANY_INFO.webstore.aiAgentName}
            onLoad={() => syncViewportToEmbed(isMobile)}
            allow="clipboard-write; microphone"
            className="block h-full w-full border-0 bg-white"
          />
        </div>
      )}
    </div>
  );
}
