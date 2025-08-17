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
    budget: number;
    allocated_hours: number;
    spent_hours: number;
    client: {
        name: string;
    };
    account_manager: {
        name: string;
    };
    project_manager: {
        name: string;
    };
}

interface MonthlySpending {
    month: string;
    total_budget: number;
    estimated_cost: number;
}

interface Stats {
    total_projects: number;
    total_budget: number;
    active_projects: number;
    completed_projects: number;
    total_allocated_hours: number;
    total_spent_hours: number;
    estimated_cost: number;
}

interface Props {
    projects: Project[];
    monthlySpending: MonthlySpending[];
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

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function FinanceManagerDashboard({ projects, monthlySpending, stats }: Props) {
    const budgetUtilization = (stats.estimated_cost / stats.total_budget) * 100;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Finance Manager Dashboard" />
            <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                    <span className="text-3xl">💰</span>
                    <Heading title="Finance Manager Dashboard" description="Monitor project budgets, costs, and financial performance" />
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
                            <span className="text-2xl">💰</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">${stats.total_budget.toLocaleString()}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Estimated Cost</CardTitle>
                            <span className="text-2xl">📊</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-orange-600">
                                ${stats.estimated_cost.toLocaleString()}
                            </div>
                            <Progress value={budgetUtilization} className="mt-2" />
                            <p className="text-xs text-gray-600 mt-1">
                                {budgetUtilization.toFixed(1)}% of total budget
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
                            <span className="text-2xl">🚀</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-600">{stats.active_projects}</div>
                            <p className="text-xs text-gray-600 mt-1">
                                {stats.total_projects} total projects
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Resource Utilization</CardTitle>
                            <span className="text-2xl">⏱️</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">
                                {((stats.total_spent_hours / stats.total_allocated_hours) * 100).toFixed(1)}%
                            </div>
                            <p className="text-xs text-gray-600 mt-1">
                                {stats.total_spent_hours}/{stats.total_allocated_hours} hours
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Monthly Spending Overview */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <span>📈</span>
                                <span>Monthly Financial Overview</span>
                            </CardTitle>
                            <CardDescription>
                                Budget allocation and estimated costs by month
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {monthlySpending.slice(0, 6).map((month) => (
                                    <div key={month.month} className="flex items-center justify-between border-b pb-2">
                                        <div>
                                            <h4 className="font-medium">
                                                {new Date(month.month + '-01').toLocaleDateString('en-US', { 
                                                    year: 'numeric', 
                                                    month: 'long' 
                                                })}
                                            </h4>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-medium">
                                                Budget: ${month.total_budget.toLocaleString()}
                                            </div>
                                            <div className="text-sm text-gray-600">
                                                Cost: ${month.estimated_cost.toLocaleString()}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {monthlySpending.length === 0 && (
                                    <div className="text-center py-4 text-gray-500">
                                        <p>No financial data available</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Project Financial Status */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <span>💳</span>
                                <span>Budget vs. Actual Costs</span>
                            </CardTitle>
                            <CardDescription>
                                Financial performance by project status
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {['in_progress', 'completed', 'pending'].map((status) => {
                                    const statusProjects = projects.filter(p => p.status === status);
                                    const totalBudget = statusProjects.reduce((sum, p) => sum + p.budget, 0);
                                    const totalCost = statusProjects.reduce((sum, p) => sum + (p.spent_hours * 50), 0);
                                    
                                    if (statusProjects.length === 0) return null;
                                    
                                    return (
                                        <div key={status} className="border rounded-lg p-4">
                                            <div className="flex items-center justify-between mb-2">
                                                <Badge className={getStatusColor(status)}>
                                                    {status.replace('_', ' ')} ({statusProjects.length})
                                                </Badge>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex justify-between text-sm">
                                                    <span>Budget Allocated:</span>
                                                    <span className="font-medium">${totalBudget.toLocaleString()}</span>
                                                </div>
                                                <div className="flex justify-between text-sm">
                                                    <span>Estimated Cost:</span>
                                                    <span className="font-medium">${totalCost.toLocaleString()}</span>
                                                </div>
                                                <div className="flex justify-between text-sm">
                                                    <span>Margin:</span>
                                                    <span className={`font-medium ${totalBudget - totalCost >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                        ${(totalBudget - totalCost).toLocaleString()}
                                                    </span>
                                                </div>
                                                <Progress 
                                                    value={(totalCost / totalBudget) * 100} 
                                                    className="mt-2"
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* All Projects Financial Summary */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <span>📊</span>
                            <span>Project Portfolio Financial Summary</span>
                        </CardTitle>
                        <CardDescription>
                            Detailed financial overview of all projects
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left py-3 px-2">Project</th>
                                        <th className="text-left py-3 px-2">Client</th>
                                        <th className="text-left py-3 px-2">Status</th>
                                        <th className="text-right py-3 px-2">Budget</th>
                                        <th className="text-right py-3 px-2">Hours</th>
                                        <th className="text-right py-3 px-2">Est. Cost</th>
                                        <th className="text-right py-3 px-2">Margin</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {projects.map((project) => {
                                        const estimatedCost = project.spent_hours * 50;
                                        const margin = project.budget - estimatedCost;
                                        return (
                                            <tr key={project.id} className="border-b hover:bg-gray-50">
                                                <td className="py-3 px-2">
                                                    <div>
                                                        <div className="font-medium">{project.name}</div>
                                                        <div className="text-gray-500 text-xs">
                                                            PM: {project.project_manager?.name || 'Not assigned'}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-3 px-2">
                                                    <div>
                                                        <div>{project.client.name}</div>
                                                        <div className="text-gray-500 text-xs">
                                                            AM: {project.account_manager.name}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-3 px-2">
                                                    <Badge className={getStatusColor(project.status)}>
                                                        {project.status.replace('_', ' ')}
                                                    </Badge>
                                                </td>
                                                <td className="py-3 px-2 text-right font-medium">
                                                    ${project.budget.toLocaleString()}
                                                </td>
                                                <td className="py-3 px-2 text-right">
                                                    {project.spent_hours}/{project.allocated_hours}h
                                                </td>
                                                <td className="py-3 px-2 text-right font-medium">
                                                    ${estimatedCost.toLocaleString()}
                                                </td>
                                                <td className={`py-3 px-2 text-right font-medium ${margin >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                    ${margin.toLocaleString()}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                            {projects.length === 0 && (
                                <div className="text-center py-8 text-gray-500">
                                    <p>No projects found.</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}