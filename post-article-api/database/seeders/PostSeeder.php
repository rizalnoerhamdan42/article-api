<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Faker\Factory as Faker;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class PostSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
      public function run()
    {
        $faker = Faker::create();
        $baseDate = Carbon::create(2025, 8, 1, 0, 30, 0); // starting date

        $categories = ['tech', 'lifestyle', 'health', 'education', 'entertainment'];
        $statuses = ['published', 'draft', 'trashed'];
        $posts = [];

        for ($i = 0; $i < 20; $i++) { // buat 20 record contoh
            $createdAt = $baseDate->copy()->addDays($i); // tiap record bertambah 1 hari
            $updatedAt = $createdAt->copy()->addHours(rand(1, 5));

            $status = $statuses[array_rand($statuses)];
            $deletedAt = null;

            if ($status === 'trashed') {
                // deleted_at random tapi setelah updated_at
                $deletedAt = $updatedAt->copy()->addHours(rand(1, 48));
            }

            $posts[] = [
                'title' => $faker->sentence(rand(6, 12)),
                'content' => $faker->paragraphs(rand(5, 10), true), // gabungkan menjadi string
                'category' => $categories[array_rand($categories)],
                'status' => $status,
                'created_at' => $createdAt,
                'updated_at' => $updatedAt,
                'deleted_at' => $deletedAt
            ];
        }

        DB::table('posts')->insert($posts);
    
    }
        
}