import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Users, MessageSquare, Share2, Bell, Eye, Edit3, Clock } from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: "online" | "offline" | "away";
  lastActive: string;
}

interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  replies: number;
}

export function TeamHub() {
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      author: "Sarah Chen",
      content: "The conversion rate from social media channels has improved significantly this month. Great work team!",
      timestamp: "2 hours ago",
      replies: 3
    },
    {
      id: "2",
      author: "Mike Rodriguez",
      content: "Should we investigate the drop in email campaign performance? I noticed a 15% decrease compared to last month.",
      timestamp: "5 hours ago",
      replies: 1
    }
  ]);

  const teamMembers: TeamMember[] = [
    { id: "1", name: "Sarah Chen", role: "Marketing Director", avatar: "SC", status: "online", lastActive: "now" },
    { id: "2", name: "Mike Rodriguez", role: "Data Analyst", avatar: "MR", status: "online", lastActive: "5 min ago" },
    { id: "3", name: "Emma Wilson", role: "Campaign Manager", avatar: "EW", status: "away", lastActive: "1 hour ago" },
    { id: "4", name: "Alex Thompson", role: "Marketing Specialist", avatar: "AT", status: "offline", lastActive: "3 hours ago" },
  ];

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        author: "You",
        content: newComment,
        timestamp: "just now",
        replies: 0
      };
      setComments([comment, ...comments]);
      setNewComment("");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-green-500";
      case "away": return "bg-yellow-500";
      case "offline": return "bg-gray-400";
      default: return "bg-gray-400";
    }
  };

  return (
    <div className="space-y-6">
      {/* Team Members */}
      <Card className="glass-card texture-noise">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-500" />
              <CardTitle>Team Members</CardTitle>
            </div>
            <Button variant="ghost" size="sm" className="glass-card">
              <Share2 className="h-4 w-4 mr-2" />
              Invite
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {teamMembers.map((member) => (
              <div key={member.id} className="glass-card p-4 rounded-lg hover:bg-white/10 dark:hover:bg-white/5 transition-colors" data-testid={`team-member-${member.id}`}>
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-pink-500 text-white">
                        {member.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(member.status)}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">{member.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{member.role}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Clock className="h-3 w-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{member.lastActive}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className={`text-xs ${member.status === 'online' ? 'text-green-600 border-green-300' : member.status === 'away' ? 'text-yellow-600 border-yellow-300' : 'text-gray-600 border-gray-300'}`}>
                    {member.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Comments & Discussions */}
      <Card className="glass-card texture-noise">
        <CardHeader>
          <div className="flex items-center space-x-2">
            <MessageSquare className="h-5 w-5 text-pink-500" />
            <CardTitle>Team Discussion</CardTitle>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Collaborate and share insights about dashboard data
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add Comment */}
          <div className="glass-card p-4 rounded-lg">
            <Textarea
              placeholder="Share your insights or ask a question..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="glass-card border-0 bg-transparent resize-none"
              rows={3}
              data-testid="comment-input"
            />
            <div className="flex justify-between items-center mt-3">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Eye className="h-4 w-4" />
                <span>Visible to all team members</span>
              </div>
              <Button 
                onClick={handleAddComment}
                size="sm"
                className="bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600 text-white border-0"
                data-testid="add-comment"
              >
                <Edit3 className="h-4 w-4 mr-2" />
                Comment
              </Button>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-3">
            {comments.map((comment) => (
              <div key={comment.id} className="glass-card p-4 rounded-lg hover:bg-white/10 dark:hover:bg-white/5 transition-colors" data-testid={`comment-${comment.id}`}>
                <div className="flex items-start space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm">
                      {comment.author.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h5 className="font-medium text-gray-900 dark:text-white">{comment.author}</h5>
                      <span className="text-xs text-gray-500">{comment.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{comment.content}</p>
                    <div className="flex items-center space-x-4">
                      <Button variant="ghost" size="sm" className="text-xs h-auto p-1">
                        Reply ({comment.replies})
                      </Button>
                      <Button variant="ghost" size="sm" className="text-xs h-auto p-1">
                        Like
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Activity Feed */}
      <Card className="glass-card texture-noise">
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Bell className="h-5 w-5 text-purple-500" />
            <CardTitle>Recent Activity</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { type: "share", user: "Sarah Chen", action: "shared the Q4 Revenue dashboard", time: "10 min ago" },
              { type: "comment", user: "Mike Rodriguez", action: "commented on Campaign Performance", time: "25 min ago" },
              { type: "export", user: "Emma Wilson", action: "exported conversion data", time: "1 hour ago" },
              { type: "update", user: "Alex Thompson", action: "updated dashboard filters", time: "2 hours ago" },
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-3 glass-card p-3 rounded-lg" data-testid={`activity-${index}`}>
                <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-pink-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-medium text-gray-900 dark:text-white">{activity.user}</span>
                    <span className="text-gray-600 dark:text-gray-300"> {activity.action}</span>
                  </p>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}