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
    description: string;
    status: string;
    allocated_hours: number;
    spent_hours: number;
    budget: number;
    start_date: string;
    end_date: string;
    account_manager: {
        name: string;
        email: string;
    };
    project_manager: {
        name: string;
        email: string;
    };
    tasks_count: number;
    tickets_count: number;
}

interface Ticket {
    id: number;
    subject: string;
    status: string;
    priority: string;
    created_at: string;
    project: {
        name: string;
    };
    account_manager: {
        name: string;
    };
}

interface Stats {
    total_projects: number;
    active_projects: number;
    completed_projects: number;
    total_hours_allocated: number;
    total_hours_spent: number;
}

interface Props {
    projects: Project[];
    tickets: Ticket[];
    stats: Stats;
    [key: string]: unknown;
}

const getStatusColor = (status: string) => {
    switch (status) {
        case 'pending': return 'bg-yellow-100 text-yellow-800';
        case 'in_progress': return 'bg-blue-100 text-blue-800';
        case 'completed': return 'bg-green-100 text-green-800';
        case 'cancelled': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const getPriorityColor = (priority: string) => {
    switch (priority) {
        case 'urgent': return 'bg-red-100 text-red-800';
        case 'high': return 'bg-orange-100 text-orange-800';
        case 'medium': return 'bg-yellow-100 text-yellow-800';
        case 'low': return 'bg-green-100 text-green-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function ClientDashboard({ projects, tickets, stats }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Client Dashboard" />
            <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                    <span className="text-3xl">👤</span>
                    <Heading title="Client Dashboard" description="Track your projects and manage support tickets" />
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
                            <span className="text-2xl">📊</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_projects}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
                            <span className="text-2xl">🚀</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-600">{stats.active_projects}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Completed Projects</CardTitle>
                            <span className="text-2xl">✅</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">{stats.completed_projects}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Hours Progress</CardTitle>
                            <span className="text-2xl">⏱️</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats.total_hours_spent}/{stats.total_hours_allocated}
                            </div>
                            <Progress 
                                value={(stats.total_hours_spent / stats.total_hours_allocated) * 100} 
                                className="mt-2"
                            />
                        </CardContent>
                    </Card>
                </div>

                {/* Projects List */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <span>📋</span>
                            <span>My Projects</span>
                        </CardTitle>
                        <CardDescription>
                            Track progress and monitor resource allocation for your projects
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {projects.map((project) => {
                                const hoursProgress = (project.spent_hours / project.allocated_hours) * 100;
                                return (
                                    <div key={project.id} className="border rounded-lg p-4">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-lg">{project.name}</h3>
                                                <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                                                    {project.description}
                                                </p>
                                                
                                                {/* Project Team */}
                                                <div className="mt-3 text-sm text-gray-500">
                                                    <div className="flex items-center space-x-4">
                                                        <span>
                                                            <strong>Account Manager:</strong> {project.account_manager?.name}
                                                        </span>
                                                        <span>
                                                            <strong>Project Manager:</strong> {project.project_manager?.name}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Progress */}
                                                <div className="mt-3">
                                                    <div className="flex items-center justify-between text-sm mb-2">
                                                        <span className="text-gray-600">
                                                            Hours: {project.spent_hours}/{project.allocated_hours}
                                                        </span>
                                                        <span className="text-gray-600">
                                                            {hoursProgress.toFixed(1)}%
                                                        </span>
                                                    </div>
                                                    <Progress value={hoursProgress} />
                                                </div>

                                                {/* Metrics */}
                                                <div className="mt-3 flex items-center space-x-6 text-sm text-gray-600">
                                                    <span>📝 {project.tasks_count} tasks</span>
                                                    <span>🎫 {project.tickets_count} tickets</span>
                                                    <span>💰 ${project.budget.toLocaleString()}</span>
                                                </div>
                                            </div>
                                            <div className="ml-4 flex flex-col items-end space-y-2">
                                                <Badge className={getStatusColor(project.status)}>
                                                    {project.status.replace('_', ' ')}
                                                </Badge>
                                                <div className="text-right text-xs text-gray-500">
                                                    <div>Due: {new Date(project.end_date).toLocaleDateString()}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                            {projects.length === 0 && (
                                <div className="text-center py-8 text-gray-500">
                                    <p>No projects found. Your projects will appear here once created.</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Tickets */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <span>🎫</span>
                            <span>Recent Support Tickets</span>
                        </CardTitle>
                        <CardDescription>
                            Your latest support requests and their status
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {tickets.map((ticket) => (
                                <div key={ticket.id} className="flex items-start justify-between border rounded-lg p-3">
                                    <div className="flex-1">
                                        <h4 className="font-medium">{ticket.subject}</h4>
                                        <p className="text-sm text-gray-600">
                                            Project: {ticket.project.name}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Handled by: {ticket.account_manager?.name}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-1">
                                            {new Date(ticket.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="flex flex-col items-end space-y-1">
                                        <Badge className={getStatusColor(ticket.status)}>
                                            {ticket.status.replace('_', ' ')}
                                        </Badge>
                                        <Badge className={getPriorityColor(ticket.priority)}>
                                            {ticket.priority}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                            {tickets.length === 0 && (
                                <div className="text-center py-8 text-gray-500">
                                    <p>No tickets found. Your support requests will appear here.</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}