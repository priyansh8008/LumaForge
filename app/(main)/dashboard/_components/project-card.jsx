"use client";
import { Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { useConvexMutation } from "@/hooks/use-convex-query";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";

const ProjectCard = ({ project, onEdit }) => {
  const { mutate: deleteProject, isLoading } = useConvexMutation(
    api.projects.deleteProject
  );

  const lastUpdated = formatDistanceToNow(new Date(project.updatedAt), {
    addSuffix: true,
  });

  const handleDelete = async () => {
    const confirmed = confirm(
      `Are you sure you want to delete "${project.title}"? This action cannot be undone.`
    );
    if (confirmed) {
      try {
        await deleteProject({ projectId: project._id });
        toast.success("Project deleted successfully");
      } catch (error) {
        console.error("Error deleting project:", error);
        toast.error("Failed to delete project. Please try again.");
      }
    }
  };

  return (
    <Card className="group relative bg-[#1A1A1E]/70 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm transition-all duration-300 hover:border-pink-400/40 hover:shadow-lg hover:shadow-pink-500/10">
      {/* Thumbnail */}
      <div className="aspect-video relative overflow-hidden">
        {project.thumbnailUrl ? (
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-purple-500/30 via-pink-500/30 to-blue-500/30" />
        )}

        {/* Hover Actions */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#1A1A1E]/70 via-[#1A1A1E]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="flex gap-3">
            <Button
              size="sm"
              onClick={onEdit}
              className="gap-2 bg-white/10 hover:bg-white/20 text-white font-medium backdrop-blur-md rounded-full px-4 py-2"
            >
              <Edit className="h-4 w-4" />
              Edit
            </Button>
            <Button
              size="sm"
              onClick={handleDelete}
              className="gap-2 bg-red-400 hover:bg-red-500 text-white font-medium rounded-full px-4 py-2"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Project Info */}
      <CardContent className="pb-5 pt-4">
        <h3 className="font-semibold text-lg bg-gradient-to-r from-pink-400 via-rose-300 to-lavender-300 bg-clip-text text-transparent truncate mb-2">
          {project.title}
        </h3>
        <div className="flex items-center justify-between text-sm text-neutral-400">
          <span>Updated {lastUpdated}</span>
          <Badge
            variant="secondary"
            className="text-xs bg-white/5 text-lavender-200 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1"
          >
            {project.width} × {project.height}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
