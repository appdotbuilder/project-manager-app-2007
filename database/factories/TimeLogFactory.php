<?php

namespace Database\Factories;

use App\Models\TimeLog;
use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\TimeLog>
 */
class TimeLogFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<TimeLog>
     */
    protected $model = TimeLog::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'task_id' => Task::factory(),
            'talent_id' => User::factory(),
            'hours' => fake()->randomFloat(2, 0.5, 8),
            'description' => fake()->sentence(),
            'work_date' => fake()->dateTimeBetween('-1 month', 'now'),
        ];
    }
}