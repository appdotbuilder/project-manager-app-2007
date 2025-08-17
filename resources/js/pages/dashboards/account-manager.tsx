import React from 'react';
import AppLayout from '@/layouts/app-layout';
import Heading from '@/components/heading';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Project {
    id: number;
    name: string;
    status: string;
    budget: number;
    client: {
        name: string;
        email: string;
    };
    project_manager: {
        name: string;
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
    client: {
        name: string;
    };
    project: {
        name: string;
    };
}

interface Client {
    id: number;
    name: string;
    email: string;
    client_projects_count: number;
}

interface Stats {
    total_projects: number;
    active_tickets: number;
    total_clients: number;
    total_budget: number;
}

interface Props {
    projects: Project[];
    tickets: Ticket[];
    clients: Client[];
    stats: Stats;
    [key: string]: unknown;
}

const getStatusColor = (status: string) => {
    switch (status) {
        case 'pending': return 'bg-yellow-100 text-yellow-800';
        case 'in_progress': return 'bg-blue-100 text-blue-800';
        case 'completed': return 'bg-green-100 text-green-800';
        case 'open': return 'bg-red-100 text-red-800';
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

export default function AccountManagerDashboard({ projects, tickets, clients, stats }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Account Manager Dashboard" />
            <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                    <span className="text-3xl">🤝</span>
                    <Heading title="Account Manager Dashboard" description="Manage client relationships and coordinate project communications" />
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
                            <span className="text-2xl">📊</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_projects}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
                            <span className="text-2xl">🎫</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-red-600">{stats.active_tickets}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
                            <span className="text-2xl">👥</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-600">{stats.total_clients}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
                            <span className="text-2xl">💰</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">
                                ${stats.total_budget.toLocaleString()}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Active Tickets */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <span>🚨</span>
                                <span>Active Support Tickets</span>
                            </CardTitle>
                            <CardDescription>
                                Client support requests requiring attention
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {tickets.slice(0, 5).map((ticket) => (
                                    <div key={ticket.id} className="border rounded-lg p-3">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h4 className="font-medium text-sm">{ticket.subject}</h4>
                                                <p className="text-xs text-gray-600 mt-1">
                                                    Client: {ticket.client.name}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    Project: {ticket.project.name}
                                                </p>
                                                <p className="text-xs text-gray-400 mt-1">
                                                    {new Date(ticket.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div className="flex flex-col items-end space-y-1">
                                                <Badge className={getPriorityColor(ticket.priority)}>
                                                    {ticket.priority}
                                                </Badge>
                                                <Badge className={getStatusColor(ticket.status)}>
                                                    {ticket.status.replace('_', ' ')}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {tickets.length === 0 && (
                                    <div className="text-center py-4 text-gray-500">
                                        <p>No active tickets</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Client Overview */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <span>👥</span>
                                <span>My Clients</span>
                            </CardTitle>
                            <CardDescription>
                                Clients under your management
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {clients.map((client) => (
                                    <div key={client.id} className="flex items-center justify-between border rounded-lg p-3">
                                        <div>
                                            <h4 className="font-medium">{client.name}</h4>
                                            <p className="text-sm text-gray-600">{client.email}</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-medium">
                                                {client.client_projects_count} project{client.client_projects_count !== 1 ? 's' : ''}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {clients.length === 0 && (
                                    <div className="text-center py-4 text-gray-500">
                                        <p>No clients assigned</p>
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
                            <span>📋</span>
                            <span>Managed Projects</span>
                        </CardTitle>
                        <CardDescription>
                            Projects you're coordinating with clients and project managers
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {projects.map((project) => (
                                <div key={project.id} className="border rounded-lg p-4">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <h3 className="font-semibold">{project.name}</h3>
                                            <div className="mt-2 text-sm text-gray-600 space-y-1">
                                                <p><strong>Client:</strong> {project.client.name}</p>
                                                <p><strong>Project Manager:</strong> {project.project_manager?.name || 'Not assigned'}</p>
                                                <div className="flex items-center space-x-4 mt-2">
                                                    <span>📝 {project.tasks_count} tasks</span>
                                                    <span>🎫 {project.tickets_count} tickets</span>
                                                    <span>💰 ${project.budget.toLocaleString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <Badge className={getStatusColor(project.status)}>
                                            {project.status.replace('_', ' ')}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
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