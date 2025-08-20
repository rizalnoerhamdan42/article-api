<?php


namespace App\Models;


use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Post extends Model
{
	use HasFactory;


	protected $table = 'posts';
	protected $fillable = ['title', 'content', 'category', 'status'];

	use SoftDeletes;  // ✅ tambahkan ini
 
	// Map timestamps kustom
	const CREATED_AT = 'created_at';
	const UPDATED_AT = 'updated_at';


	// Non-standard timestamps tetap aktif
	public $timestamps = true;
}