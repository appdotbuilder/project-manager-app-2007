import React from 'react';
import AppLayout from '@/layouts/app-layout';
import Heading from '@/components/heading';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface Task {
    id: number;
    name: string;
    description: string;
    status: string;
    allocated_hours: number;
    spent_hours: number;
    due_date: string;
    project: {
        name: string;
    };
    project_manager: {
        name: string;
    };
}

interface TimeLog {
    id: number;
    hours: number;
    description: string;
    work_date: string;
    task: {
        name: string;
        project: {
            name: string;
        };
    };
}

interface Stats {
    total_tasks: number;
    active_tasks: number;
    completed_tasks: number;
    total_hours_logged: number;
    this_week_hours: number;
}

interface Props {
    tasks: Task[];
    recentTimeLogs: TimeLog[];
    stats: Stats;
    [key: string]: unknown;
}

const getStatusColor = (status: string) => {
    switch (status) {
        case 'assigned': return 'bg-blue-100 text-blue-800';
        case 'in_progress': return 'bg-purple-100 text-purple-800';
        case 'completed': return 'bg-green-100 text-green-800';
        case 'pending': return 'bg-yellow-100 text-yellow-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function TalentDashboard({ tasks, recentTimeLogs, stats }: Props) {
    const activeTasks = tasks.filter(task => ['assigned', 'in_progress'].includes(task.status));
    const completedTasks = tasks.filter(task => task.status === 'completed');

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Talent Dashboard" />
            <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                    <span className="text-3xl">⚡</span>
                    <Heading title="Talent Dashboard" description="View your assigned tasks and track your work progress" />
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
                            <span className="text-2xl">📝</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_tasks}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Tasks</CardTitle>
                            <span className="text-2xl">🚀</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-600">{stats.active_tasks}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Completed Tasks</CardTitle>
                            <span className="text-2xl">✅</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">{stats.completed_tasks}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">This Week</CardTitle>
                            <span className="text-2xl">📅</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-purple-600">{stats.this_week_hours}h</div>
                            <p className="text-xs text-gray-600 mt-1">Hours logged</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
                            <span className="text-2xl">⏱️</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-orange-600">{stats.total_hours_logged}h</div>
                            <p className="text-xs text-gray-600 mt-1">All time</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Active Tasks */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <span>🎯</span>
                                <span>Active Tasks</span>
                            </CardTitle>
                            <CardDescription>
                                Tasks currently assigned to you
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {activeTasks.map((task) => {
                                    const progress = (task.spent_hours / task.allocated_hours) * 100;
                                    const isOverdue = new Date(task.due_date) < new Date();
                                    return (
                                        <div key={task.id} className="border rounded-lg p-4">
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <h4 className="font-medium">{task.name}</h4>
                                                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                                        {task.description}
                                                    </p>
                                                    <p className="text-sm text-gray-500 mt-2">
                                                        Project: {task.project.name}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        PM: {task.project_manager.name}
                                                    </p>
                                                    
                                                    {/* Progress */}
                                                    <div className="mt-3">
                                                        <div className="flex items-center justify-between text-sm mb-2">
                                                            <span className="text-gray-600">
                                                                Progress: {task.spent_hours}/{task.allocated_hours}h
                                                            </span>
                                                            <span className="text-gray-600">
                                                                {progress.toFixed(1)}%
                                                            </span>
                                                        </div>
                                                        <Progress value={progress} />
                                                    </div>
                                                    
                                                    <p className={`text-sm mt-2 ${isOverdue ? 'text-red-600' : 'text-gray-500'}`}>
                                                        Due: {new Date(task.due_date).toLocaleDateString()}
                                                        {isOverdue && ' (Overdue!)'}
                                                    </p>
                                                </div>
                                                <Badge className={getStatusColor(task.status)}>
                                                    {task.status.replace('_', ' ')}
                                                </Badge>
                                            </div>
                                        </div>
                                    );
                                })}
                                {activeTasks.length === 0 && (
                                    <div className="text-center py-8 text-gray-500">
                                        <p>🎉 No active tasks! All caught up.</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Time Logs */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <span>📊</span>
                                <span>Recent Work Logs</span>
                            </CardTitle>
                            <CardDescription>
                                Your recent time entries and progress updates
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {recentTimeLogs.map((log) => (
                                    <div key={log.id} className="border rounded-lg p-3">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h4 className="font-medium text-sm">{log.task.name}</h4>
                                                <p className="text-xs text-gray-600">
                                                    Project: {log.task.project.name}
                                                </p>
                                                <p className="text-sm text-gray-700 mt-1">
                                                    {log.description}
                                                </p>
                                                <p className="text-xs text-gray-400 mt-1">
                                                    {new Date(log.work_date).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-lg font-bold text-blue-600">
                                                    {log.hours}h
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {recentTimeLogs.length === 0 && (
                                    <div className="text-center py-4 text-gray-500">
                                        <p>No time logs yet. Start tracking your work!</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Completed Tasks */}
                {completedTasks.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <span>✅</span>
                                <span>Recently Completed Tasks</span>
                            </CardTitle>
                            <CardDescription>
                                Tasks you've successfully completed
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {completedTasks.slice(0, 6).map((task) => (
                                    <div key={task.id} className="border rounded-lg p-3 bg-green-50">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h4 className="font-medium text-sm">{task.name}</h4>
                                                <p className="text-xs text-gray-600 mt-1">
                                                    Project: {task.project.name}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    Hours: {task.spent_hours}/{task.allocated_hours}
                                                </p>
                                            </div>
                                            <Badge className={getStatusColor(task.status)}>
                                                ✅ Done
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}