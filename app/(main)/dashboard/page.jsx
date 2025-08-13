"use client";
import { Button } from '@/components/ui/button';
import { api } from '@/convex/_generated/api';
import { useConvexQuery } from '@/hooks/use-convex-query';
import { Plus, Sparkles } from 'lucide-react';
import React, { useState } from 'react';
import { BarLoader } from 'react-spinners';
import { NewProjectModal } from './_components/new-project-modal';
import { ProjectGrid } from './_components/project-grid';

const Dashboard = () => {
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const { data: projects, isLoading } = useConvexQuery(api.projects.getUserProjects);

  return (
    <div className="min-h-screen pb-16 relative">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-extrabold mb-2 bg-gradient-to-r from-pink-500 via-rose-400 to-purple-400 bg-clip-text text-transparent">
              Your Projects
            </h1>
            <p className="text-lavender-300/80">
              Create and manage your AI-powered image designs
            </p>
          </div>
          <div className="relative inline-block">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full blur-md opacity-70 transition duration-300 group-hover:opacity-100"></div>
            <Button
              onClick={() => setShowNewProjectModal(true)}
              size="lg"
              className="relative z-10 gap-2 bg-white/5 border border-white/10 text-white font-semibold rounded-full px-6 py-3 shadow-lg hover:bg-white/10 transition-all backdrop-blur-md"
            >
              <Plus className="h-5 w-5" />
              New Project
            </Button>
          </div>
        </div>

        {/* Project Grid / Empty State */}
        {isLoading ? (
          <div className="py-10">
            <BarLoader
              width={"100%"}
              color="rgba(236, 72, 153, 0.8)" // pastel pink
            />
          </div>
        ) : projects && projects.length > 0 ? (
          <ProjectGrid projects={projects} />
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <h3 className="text-2xl font-semibold bg-gradient-to-r from-pink-400 via-rose-300 to-lavender-300 bg-clip-text text-transparent mb-3">
              Create your first project
            </h3>
            <p className="text-neutral-400 mb-8 max-w-md">
              Upload an image to start editing with our powerful AI tools
            </p>
            <div className="relative inline-block">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full blur-md opacity-70"></div>
              <Button
                onClick={() => setShowNewProjectModal(true)}
                size="xl"
                className="relative z-10 gap-2 bg-white/5 border border-white/10 text-white font-semibold rounded-full px-8 py-4 shadow-lg hover:bg-white/10 transition-all backdrop-blur-md"
              >
                <Sparkles className="h-5 w-5" />
                Start Creating
              </Button>
            </div>
          </div>
        )}

        {/* Modal */}
        <NewProjectModal
          isOpen={showNewProjectModal}
          onClose={() => setShowNewProjectModal(false)}
        />
      </div>
    </div>
  );
};

export default Dashboard;
