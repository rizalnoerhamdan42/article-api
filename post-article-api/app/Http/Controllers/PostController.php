<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Post;

class PostController extends Controller
{
    public function index(Request $request)
    {
        $status = $request->query('status', 'published');
        $query = Post::query();

        if ($status === 'drafts') {
            $query->where('status', 'draft');
        } elseif ($status === 'trashed') {
            $query->onlyTrashed();
        } else {
            $query->where('status', 'published');
        }

        return response()->json(['data' => $query->get()]);
    }

        public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|min:3',
            'content' => 'required|string|min:200',
            'category' => 'required|string|min:3',
            'status' => 'required|in:published,draft'
        ]);

        $post = Post::create($request->only(['title', 'content', 'category', 'status']));
        return response()->json(['data' => $post], 201);
    }

    public function show($id)
    {
        $post = Post::findOrFail($id);
        return response()->json(['data' => $post]);
    }

    public function update(Request $request, $id)
    {
        $post = Post::findOrFail($id);
        $validated = $request->validate([
            'title' => 'required|string|min:5',
            'content' => 'required|string|min:10',
            'category' => 'required|string|min:3',
            'status' => 'required|string|in:published,draft',
        ]);

        $post->update($validated);
        return response()->json(['data' => $post, 'message' => 'Post updated']);
    }

    public function destroy($id)
    {
        $post = Post::findOrFail($id);
        $post->delete();
        return response()->json(['message' => 'Post moved to trash']);
    }

    public function restore($id)
    {
        $post = Post::withTrashed()->findOrFail($id);
        $post->restore();
        return response()->json(['message' => 'Post restored']);
    }
}