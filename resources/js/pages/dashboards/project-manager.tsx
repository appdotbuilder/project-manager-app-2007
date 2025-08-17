import React from 'react';
import AppLayout from '@/layouts/app-layout';
import Heading from '@/components/heading';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface Project {
    id: number;
    name: string;
    status: string;
    allocated_hours: number;
    spent_hours: number;
    client: {
        name: string;
    };
    account_manager: {
        name: string;
    };
    tasks_count: number;
}

interface Task {
    id: number;
    name: string;
    status: string;
    allocated_hours: number;
    spent_hours: number;
    due_date: string;
    project: {
        name: string;
    };
    talent: {
        name: string;
    } | null;
}

interface Talent {
    id: number;
    name: string;
    email: string;
    assigned_tasks_count: number;
}

interface Stats {
    total_projects: number;
    active_tasks: number;
    available_talents: number;
    total_allocated_hours: number;
    total_spent_hours: number;
}

interface Props {
    projects: Project[];
    tasks: Task[];
    talents: Talent[];
    stats: Stats;
    [key: string]: unknown;
}

const getStatusColor = (status: string) => {
    switch (status) {
        case 'pending': return 'bg-yellow-100 text-yellow-800';
        case 'assigned': return 'bg-blue-100 text-blue-800';
        case 'in_progress': return 'bg-purple-100 text-purple-800';
        case 'completed': return 'bg-green-100 text-green-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function ProjectManagerDashboard({ projects, tasks, talents, stats }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Project Manager Dashboard" />
            <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                    <span className="text-3xl">🎯</span>
                    <Heading title="Project Manager Dashboard" description="Organize development stages and coordinate with your team" />
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Projects</CardTitle>
                            <span className="text-2xl">📊</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_projects}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Tasks</CardTitle>
                            <span className="text-2xl">📝</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-600">{stats.active_tasks}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
                            <span className="text-2xl">⚡</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-purple-600">{stats.available_talents}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Hours Allocated</CardTitle>
                            <span className="text-2xl">⏱️</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_allocated_hours}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Hours Spent</CardTitle>
                            <span className="text-2xl">✅</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">{stats.total_spent_hours}</div>
                            <Progress 
                                value={(stats.total_spent_hours / stats.total_allocated_hours) * 100} 
                                className="mt-2"
                            />
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Active Tasks */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <span>⚡</span>
                                <span>Active Tasks</span>
                            </CardTitle>
                            <CardDescription>
                                Tasks requiring your attention or team coordination
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {tasks.map((task) => {
                                    const progress = (task.spent_hours / task.allocated_hours) * 100;
                                    return (
                                        <div key={task.id} className="border rounded-lg p-3">
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <h4 className="font-medium text-sm">{task.name}</h4>
                                                    <p className="text-xs text-gray-600 mt-1">
                                                        Project: {task.project.name}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        Assigned to: {task.talent?.name || 'Not assigned'}
                                                    </p>
                                                    <div className="mt-2">
                                                        <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                                                            <span>{task.spent_hours}/{task.allocated_hours}h</span>
                                                            <span>{progress.toFixed(0)}%</span>
                                                        </div>
                                                        <Progress value={progress} className="h-2" />
                                                    </div>
                                                    <p className="text-xs text-gray-400 mt-1">
                                                        Due: {new Date(task.due_date).toLocaleDateString()}
                                                    </p>
                                                </div>
                                                <Badge className={getStatusColor(task.status)}>
                                                    {task.status.replace('_', ' ')}
                                                </Badge>
                                            </div>
                                        </div>
                                    );
                                })}
                                {tasks.length === 0 && (
                                    <div className="text-center py-4 text-gray-500">
                                        <p>No active tasks</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Team Members */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <span>👥</span>
                                <span>Development Team</span>
                            </CardTitle>
                            <CardDescription>
                                Available team members and their current workload
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {talents.map((talent) => (
                                    <div key={talent.id} className="flex items-center justify-between border rounded-lg p-3">
                                        <div>
                                            <h4 className="font-medium">{talent.name}</h4>
                                            <p className="text-sm text-gray-600">{talent.email}</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-medium">
                                                {talent.assigned_tasks_count} active task{talent.assigned_tasks_count !== 1 ? 's' : ''}
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                {talent.assigned_tasks_count === 0 ? 'Available' : 'Busy'}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {talents.length === 0 && (
                                    <div className="text-center py-4 text-gray-500">
                                        <p>No team members available</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Projects Overview */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <span>📊</span>
                            <span>Project Portfolio</span>
                        </CardTitle>
                        <CardDescription>
                            All projects under your technical management
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {projects.map((project) => {
                                const progress = (project.spent_hours / project.allocated_hours) * 100;
                                return (
                                    <div key={project.id} className="border rounded-lg p-4">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="font-semibold">{project.name}</h3>
                                                <div className="mt-2 text-sm text-gray-600 space-y-1">
                                                    <p><strong>Client:</strong> {project.client.name}</p>
                                                    <p><strong>Account Manager:</strong> {project.account_manager.name}</p>
                                                    <div className="flex items-center space-x-4 mt-2">
                                                        <span>📝 {project.tasks_count} tasks</span>
                                                        <span>⏱️ {project.spent_hours}/{project.allocated_hours}h</span>
                                                    </div>
                                                </div>
                                                <div className="mt-3">
                                                    <div className="flex items-center justify-between text-sm mb-1">
                                                        <span className="text-gray-600">Progress</span>
                                                        <span className="text-gray-600">{progress.toFixed(1)}%</span>
                                                    </div>
                                                    <Progress value={progress} />
                                                </div>
                                            </div>
                                            <Badge className={getStatusColor(project.status)}>
                                                {project.status.replace('_', ' ')}
                                            </Badge>
                                        </div>
                                    </div>
                                );
                            })}
                            {projects.length === 0 && (
                                <div className="text-center py-8 text-gray-500">
                                    <p>No projects assigned to you yet.</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}