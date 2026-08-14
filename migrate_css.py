import sys

source_path = r'd:\Mndsevy\Y-d\brouillon_02\src\styles\tokens.css'
target_path = r'd:\Mndsevy\Y-d\Alliance\Frontend\src\index.css'

with open(source_path, 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace('--primary: #00C4CC;', '--primary: #007FFF;')
content = content.replace('--primary-light: #5CE1E6;', '--primary-light: #3B82F6;')
content = content.replace('--primary-soft: #E0F7FA;', '--primary-soft: rgba(0, 127, 255, 0.1);')

content = content.replace('--secondary: #7D2AE8;', '--secondary: #F7D618;')
content = content.replace('--secondary-soft: #F3E8FF;', '--secondary-soft: rgba(247, 214, 24, 0.15);')

content = content.replace('--danger: #EF4444;', '--danger: #CE1021;')
content = content.replace('--danger-soft: #FEE2E2;', '--danger-soft: rgba(206, 16, 33, 0.15);')

tailwind_header = '@import "tailwindcss";\n@custom-variant dark (&:is([data-theme="dark"] *));\n\n'

with open(target_path, 'w', encoding='utf-8') as f:
    f.write(tailwind_header + content)

print('Successfully migrated tokens.css to index.css')
