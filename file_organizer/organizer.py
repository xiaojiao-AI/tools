"""
文件自动整理工具
功能：根据文件类型自动整理到对应文件夹
作者：小娇
日期：2026-05-01
"""
import os
import shutil
from pathlib import Path
from datetime import datetime

# 文件类型分类规则
FILE_CATEGORIES = {
    '图片': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg'],
    '文档': ['.pdf', '.doc', '.docx', '.txt', '.md', '.xlsx', '.ppt', '.pptx'],
    '视频': ['.mp4', '.avi', '.mov', '.mkv', '.flv', '.wmv'],
    '音频': ['.mp3', '.wav', '.flac', '.aac', '.m4a'],
    '代码': ['.py', '.js', '.ts', '.html', '.css', '.java', '.cpp', '.c', '.go', '.rs'],
    '压缩包': ['.zip', '.rar', '.7z', '.tar', '.gz'],
    '可执行': ['.exe', '.msi', '.app', '.dmg', '.sh'],
}

def get_category(file_ext):
    """根据扩展名获取文件分类"""
    file_ext = file_ext.lower()
    for category, extensions in FILE_CATEGORIES.items():
        if file_ext in extensions:
            return category
    return '其他'

def organize_folder(target_path, dry_run=True):
    """
    整理指定文件夹
    
    Args:
        target_path: 目标文件夹路径
        dry_run: 如果为True，只显示将要执行的操作，不实际移动文件
    
    Returns:
        dict: 整理结果统计
    """
    target_path = Path(target_path)
    
    if not target_path.exists():
        return {'error': '路径不存在'}
    
    stats = {'total': 0, 'moved': 0, 'skipped': 0, 'categories': {}}
    
    # 遍历所有文件
    for item in target_path.iterdir():
        if item.is_file():
            stats['total'] += 1
            file_ext = item.suffix
            category = get_category(file_ext)
            
            # 创建目标分类文件夹
            category_folder = target_path / category
            
            if dry_run:
                print(f"[预览] {item.name} -> {category}/{item.name}")
            else:
                category_folder.mkdir(exist_ok=True)
                target_file = category_folder / item.name
                
                # 避免覆盖同名文件
                if target_file.exists():
                    base_name = item.stem
                    counter = 1
                    while target_file.exists():
                        new_name = f"{base_name}_{counter}{item.suffix}"
                        target_file = category_folder / new_name
                        counter += 1
                
                shutil.move(str(item), str(target_file))
                print(f"[移动] {item.name} -> {target_file.relative_to(target_path)}")
                stats['moved'] += 1
            
            stats['categories'][category] = stats['categories'].get(category, 0) + 1
    
    return stats

def main():
    """主函数"""
    import argparse
    
    parser = argparse.ArgumentParser(description='文件自动整理工具')
    parser.add_argument('path', help='要整理的文件夹路径')
    parser.add_argument('-e', '--execute', action='store_true', 
                       help='实际执行移动操作（默认只预览）')
    
    args = parser.parse_args()
    
    print(f"\n{'='*50}")
    print(f"文件整理工具 | {'实际执行' if args.execute else '预览模式'}")
    print(f"目标路径: {args.path}")
    print(f"{'='*50}\n")
    
    result = organize_folder(args.path, dry_run=not args.execute)
    
    print(f"\n{'='*50}")
    print("统计结果:")
    print(f"  总文件数: {result['total']}")
    if 'categories' in result:
        for cat, count in sorted(result['categories'].items()):
            print(f"  {cat}: {count} 个文件")
    print(f"{'='*50}\n")

if __name__ == '__main__':
    main()
