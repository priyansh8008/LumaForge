"use client";

import { CanvasContext } from '@/context/context';
import { api } from '@/convex/_generated/api';
import { useConvexQuery } from '@/hooks/use-convex-query';
import { Loader2, Monitor } from 'lucide-react';
import { useParams } from 'next/navigation';
import React, { useState } from 'react';
import { RingLoader } from 'react-spinners';
import { useMutation } from 'convex/react';
import { toast } from 'sonner'; // Make sure you have sonner installed or replace with your toast
import { FabricImage } from 'fabric'; // Import FabricImage to load/reset images
import CanvasEditor from './_components/canvas';
import FloatingShapes from '@/components/floating-shapes';
import EditorTopbar from './_components/editor-topbar';
import EditorSidebar from './_components/editor-sidebar';

const Editor = () => {
  const params = useParams();
  const projectId = params.projectId;

  const [canvasEditor, setCanvasEditor] = useState(null);
  const [processingMessage, setProcessingMessage] = useState(null);
  const [activeTool, setActiveTool] = useState("resize");

  const [isSaving, setIsSaving] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const updateProject = useMutation(api.projects.updateProject);
  const resetProject = useMutation(api.projects.resetProject);

  const {
    data: project,
    isLoading,
    error,
  } = useConvexQuery(api.projects.getProject, { projectId });

  // Save handler: send canvas state to backend
  const handleSave = async () => {
    if (!canvasEditor) {
      toast.error("Canvas not ready to save");
      return;
    }

    setIsSaving(true);
    try {
      const canvasState = canvasEditor.toJSON();

      await updateProject({
        projectId,
        canvasState,
        currentImageUrl: project.currentImageUrl || null,
      });

      toast.success("Project saved successfully!");
    } catch (err) {
      console.error("Save error:", err);
      toast.error("Failed to save project.");
    } finally {
      setIsSaving(false);
    }
  };

  // Reset handler: call mutation then reset frontend canvas
  const handleReset = async () => {
  if (!canvasEditor) {
    toast.error("Canvas not ready to reset");
    return;
  }
  if (!project.originalImageUrl) {
    toast.error("No original image URL to reset to");
    return;
  }

  setIsResetting(true);
  try {
    // If your reset mutation does backend reset, keep it, else comment out for testing
    await resetProject({ projectId });

    // Clear and reset canvas size & zoom
    canvasEditor.clear();
    canvasEditor.backgroundColor = "#ffffff";
    canvasEditor.backgroundImage = null;

    canvasEditor.setViewportTransform([1, 0, 0, 1, 0, 0]);
    canvasEditor.setZoom(1);
    canvasEditor.setDimensions({
      width: project.width,
      height: project.height,
    });

    console.log("Original Image URL:", project.originalImageUrl);

    // Load original image with timeout
    const loadImageWithTimeout = (url, timeout = 10000) => {
      return Promise.race([
        FabricImage.fromURL(url, { crossOrigin: "anonymous" }),
        new Promise((_, reject) => setTimeout(() => reject(new Error("Image load timeout")), timeout))
      ]);
    };

    const fabricImage = await loadImageWithTimeout(project.originalImageUrl);

    const imgAspectRatio = fabricImage.width / fabricImage.height;
    const canvasAspectRatio = project.width / project.height;
    const scale =
      imgAspectRatio > canvasAspectRatio
        ? project.width / fabricImage.width
        : project.height / fabricImage.height;

    fabricImage.set({
      left: project.width / 2,
      top: project.height / 2,
      originX: "center",
      originY: "center",
      scaleX: scale,
      scaleY: scale,
      selectable: true,
      evented: true,
    });

    fabricImage.filters = [];
    canvasEditor.add(fabricImage);
    canvasEditor.centerObject(fabricImage);
    canvasEditor.setActiveObject(fabricImage);

    canvasEditor.requestRenderAll();

    toast.success("Canvas reset to original image");
  } catch (err) {
    console.error("Reset error:", err);
    toast.error("Failed to reset canvas: " + (err.message || err));
  } finally {
    setIsResetting(false);
  }
};


  if (isLoading) {
    return (
      <div className="min-h-screen relative flex flex-col items-center justify-center text-center p-0 m-0">
        <Loader2 className="h-8 w-8 animate-spin text-pink-400 mb-3" />
        <p className="text-pink-200 text-base">Loading your project...</p>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center p-0 m-0 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[#141417] via-[#1A1A1E] to-[#141417] z-0" />
        <FloatingShapes />
        <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px] z-10 pointer-events-none" />
        <div className="text-center z-20">
          <h1 className="text-2xl font-bold text-white mb-2">Project Not Found</h1>
          <p className="text-white/70">
            The project you are trying to access does not exist or has been deleted.
          </p>
        </div>
      </div>
    );
  }

  return (
    <CanvasContext.Provider
      value={{
        canvasEditor,
        setCanvasEditor,
        activeTool,
        onToolChange: setActiveTool,
        processingMessage,
        setProcessingMessage,
      }}
    >
      <main className="relative min-h-screen bg-[#141417] text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#141417] via-[#1A1A1E] to-[#141417] z-0" />
        <FloatingShapes />
        <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px] z-10 pointer-events-none" />

        <div className="relative z-20 p-0 m-0">
          <div className="block lg:hidden min-h-screen relative flex items-center justify-center p-6">
            <div>
              <Monitor className="h-16 w-16 text-cyan-400 mx-auto mb-6" />
              <h1 className="text-center text-2xl font-bold text-white mb-4">
                Desktop Required
              </h1>
              <p className="text-center text-white/70 text-lg mb-2">
                This editor is designed for desktop use only.
              </p>
              <p className="text-white/50 text-sm">
                Please switch to a desktop browser to access the full editing experience.
              </p>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="flex flex-col h-screen">
              {processingMessage && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center">
                  <div className="rounded-lg p-6 flex flex-col items-center gap-4">
                    <RingLoader color="#fff" />
                    <div className="text-center">
                      <p className="text-white font-medium">{processingMessage}</p>
                      <p className="text-white/70 text-sm mt-1">
                        Please wait while we process your request
                      </p>
                    </div>
                  </div>
                </div>
              )}
              <EditorTopbar
                project={project}
                isSaving={isSaving}
                onSave={handleSave}
                isResetting={isResetting}
                onReset={handleReset}
              />
              <div className="flex flex-1 overflow-hidden">
                <EditorSidebar project={project} />
                <div className="flex-1 bg-transparent">
                  <CanvasEditor
                    project={project}
                    setCanvasEditor={setCanvasEditor}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </CanvasContext.Provider>
  );
};

export default Editor;
