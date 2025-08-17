<?php

namespace Database\Factories;

use App\Models\Task;
use App\Models\Project;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Task>
 */
class TaskFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<Task>
     */
    protected $model = Task::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'project_id' => Project::factory(),
            'name' => fake()->sentence(4),
            'description' => fake()->paragraph(2),
            'project_manager_id' => User::factory(),
            'status' => fake()->randomElement(['pending', 'assigned', 'in_progress', 'completed', 'cancelled']),
            'allocated_hours' => fake()->randomFloat(2, 1, 40),
            'spent_hours' => 0,
            'due_date' => fake()->dateTimeBetween('now', '+2 months'),
        ];
    }
}