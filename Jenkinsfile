pipeline {
    agent any

    environment {
        IMAGE_NAME = 'strokeandsignal'
        IMAGE_TAG  = "${env.BUILD_NUMBER}"
        CONTAINER_NAME = 'strokeandsignal'
        HOST_PORT = '9090'
        // Uncomment and set these if you want to push to Docker Hub later:
        // DOCKERHUB_CREDENTIALS = credentials('dockerhub-creds')
        // DOCKERHUB_REPO = 'yourdockerhubusername/strokeandsignal'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Pulling latest source from GitHub...'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                echo "Building image ${IMAGE_NAME}:${IMAGE_TAG}"
                bat "docker build -t %IMAGE_NAME%:%IMAGE_TAG% -t %IMAGE_NAME%:latest ."
            }
        }

        stage('Stop Previous Container') {
            steps {
                echo 'Removing any existing container with the same name...'
                bat "docker rm -f %CONTAINER_NAME% || exit 0"
            }
        }

        stage('Run Container') {
            steps {
                echo "Starting new container on port ${HOST_PORT}"
                bat "docker run -d -p %HOST_PORT%:80 --name %CONTAINER_NAME% %IMAGE_NAME%:latest"
            }
        }

        stage('Health Check') {
            steps {
                echo 'Waiting for container to report healthy (polling for up to 60s)...'
                bat '''
                    setlocal enabledelayedexpansion
                    set ATTEMPTS=0
                    :checkloop
                    set /a ATTEMPTS+=1
                    for /f "tokens=*" %%i in ('docker inspect --format="{{.State.Health.Status}}" %CONTAINER_NAME%') do set HEALTH=%%i
                    echo Attempt !ATTEMPTS!: container health = !HEALTH!
                    if "!HEALTH!"=="healthy" (
                        echo Container is healthy.
                        exit /b 0
                    )
                    if !ATTEMPTS! GEQ 12 (
                        echo Container did not become healthy in time.
                        exit /b 1
                    )
                    ping 127.0.0.1 -n 6 > nul
                    goto checkloop
                '''
            }
        }

        // Optional stage - only needed if pushing to Docker Hub (assignment marks this optional)
        /*
        stage('Push to Docker Hub') {
            steps {
                bat "docker login -u %DOCKERHUB_CREDENTIALS_USR% -p %DOCKERHUB_CREDENTIALS_PSW%"
                bat "docker tag %IMAGE_NAME%:latest %DOCKERHUB_REPO%:latest"
                bat "docker push %DOCKERHUB_REPO%:latest"
            }
        }
        */
    }

    post {
        success {
            echo 'Pipeline completed successfully — site is running at http://localhost:9090'
        }
        failure {
            echo 'Pipeline failed — check the console output above for the failing stage.'
        }
    }
}